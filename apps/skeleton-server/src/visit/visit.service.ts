import { VisitCancelledEvent } from '@/notification/events/visit-cancelled.event';
import { VisitDataChangedEvent } from '@/notification/events/visit-data-changed.event';
import {
  BadRequestException,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Status, type Visit, VisitPart } from '@prisma/client';
import {
  advanceDateByMinutes,
  isAtLeastOneDayBetween,
  isNewStartDateValid,
  minutesBetween
} from '@timeslotter/date-utils';

import { PrismaService } from '@/common/prisma.service';
import {
  visitPartWithEmployee,
  visitPartWithEmployeeAndService
} from '@/common/prismaQuery';

import { ChangeVisitData } from '@/schemas/visit';

@Injectable()
export class VisitService {
  constructor(
    private prisma: PrismaService,
    private eventEmitter: EventEmitter2
  ) {}

  public async getAllVisits() {
    return await this.prisma.visit.findMany();
  }

  public async getVisitById(id: VisitPart['id']) {
    const visit = await this.prisma.visit.findUnique({
      where: { id },
      include: {
        visitParts: visitPartWithEmployee
      }
    });

    if (!visit) {
      throw new NotFoundException({
        message: `Visit with id=${id} not found`
      });
    }

    return visit;
  }

  public async changeVisitData(data: ChangeVisitData & { id: Visit['id'] }) {
    const { id, startDate } = data;

    const { oldVisit, newVisit, clientData, companyData } =
      await this.prisma.$transaction(async (tx) => {
        const oldVisit = await tx.visit.findUnique({
          where: { id },
          include: {
            visitParts: visitPartWithEmployeeAndService
          }
        });

        if (!oldVisit) {
          throw new NotFoundException({
            message: `Visit with id=${id} not found`
          });
        }

        const oldStartDate = oldVisit.visitParts[0]!.startDate;

        const newOldStartDateDifference = minutesBetween(
          oldStartDate,
          startDate
        );

        if (!oldVisit.canDateBeChanged && newOldStartDateDifference !== 0) {
          throw new BadRequestException(
            'Cannot change the date of a visit because it has been already changed'
          );
        }

        if (!isNewStartDateValid(startDate, oldStartDate)) {
          throw new BadRequestException(
            'New visit start date should be at most 7 days later from the initial one'
          );
        }

        const visit = await tx.visit.update({
          where: { id },
          data: {
            canDateBeChanged:
              oldVisit.canDateBeChanged &&
              newOldStartDateDifference === 0 &&
              !oldVisit.visitParts.every(
                (visitPart) =>
                  visitPart.status === Status.CLOSED ||
                  visitPart.status === Status.CANCELLED
              ),
            visitParts: {
              update: oldVisit.visitParts.map((visitPart) => {
                const newStartDate = advanceDateByMinutes(
                  visitPart.startDate,
                  newOldStartDateDifference
                );
                const newEndDate = advanceDateByMinutes(
                  visitPart.endDate,
                  newOldStartDateDifference
                );
                return {
                  where: { id: visitPart.id },
                  data: {
                    status: Status.TO_BE_CONFIRMED,
                    startDate: newStartDate.toISOString(),
                    endDate: newEndDate.toISOString()
                  }
                };
              })
            }
          },
          include: {
            visitParts: visitPartWithEmployeeAndService,
            reservation: {
              include: {
                client: {
                  select: {
                    id: true,
                    firstName: true,
                    lastName: true,
                    email: true,
                    phone: true,
                    companyId: true,
                    company: true
                  }
                }
              }
            }
          }
        });

        const {
          client: { company, ...clientData }
        } = visit.reservation;

        return { oldVisit, newVisit: visit, companyData: company, clientData };
      });

    this.eventEmitter.emit(
      'visit.data.changed',
      new VisitDataChangedEvent(
        clientData,
        oldVisit,
        newVisit,
        newVisit.reservation.name,
        companyData
      )
    );

    return newVisit;
  }

  public async cancelVisit(id: Visit['id']) {
    const oldVisit = await this.prisma.visit.findUnique({
      where: { id },
      include: {
        visitParts: visitPartWithEmployee
      }
    });

    if (!oldVisit) {
      throw new NotFoundException({
        message: `Visit with id=${id} not found`
      });
    }
    const oldVisitData = oldVisit;

    const cancelledVisit = await this.prisma.visit.update({
      where: { id },
      data: {
        detergentsCost: isAtLeastOneDayBetween(
          new Date(),
          oldVisitData.visitParts[0]!.startDate
        )
          ? 0
          : (oldVisitData.detergentsCost?.toNumber() ?? 0) / 2,
        canDateBeChanged: false,
        visitParts: {
          update: oldVisitData.visitParts.map((visitPart) => {
            return {
              where: { id: visitPart.id },
              data: {
                status: Status.CANCELLED,
                cost: isAtLeastOneDayBetween(new Date(), visitPart.startDate)
                  ? 0
                  : visitPart.cost.toNumber() / 2
              }
            };
          })
        }
      },
      include: {
        visitParts: visitPartWithEmployeeAndService,
        reservation: {
          include: {
            client: {
              select: {
                id: true,
                email: true,
                firstName: true,
                lastName: true,
                phone: true,
                companyId: true,
                company: true
              }
            }
          }
        }
      }
    });

    if (!cancelledVisit) {
      throw new NotFoundException({
        message: `Visit with id=${id} not found`
      });
    }

    const {
      reservation: {
        client: { company }
      },
      ...cancelledVisitData
    } = cancelledVisit;

    this.eventEmitter.emit(
      'visit.cancelled',
      new VisitCancelledEvent(
        cancelledVisit.reservation.client,
        cancelledVisitData,
        cancelledVisit.reservation.name,
        company
      )
    );

    return cancelledVisit;
  }
}
