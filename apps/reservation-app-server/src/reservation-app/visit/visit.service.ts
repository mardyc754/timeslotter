import { BookingRulesService } from '@/tenancy/booking-rules/booking-rules.service';
import { CompanyService } from '@/tenancy/company/company.service';
import { visitEvent } from '@/tenancy/notification/base/constants';
import { VisitCancelledEvent } from '@/tenancy/notification/events/visit-cancelled.event';
import { VisitDataChangedEvent } from '@/tenancy/notification/events/visit-data-changed.event';
import { PRISMA_CLIENT } from '@/tenancy/prisma/prisma.module';
import {
  selectClientWithCompany,
  visitPartWithEmployee,
  visitPartWithEmployeeAndService
} from '@/tenancy/prisma/prismaQuery';
import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import {
  advanceDateByMinutes,
  isNewStartDateValid,
  minutesBetween
} from '@timeslotter/date-utils';
import {
  PrismaClient,
  Status,
  type Visit,
  VisitPart
} from '@timeslotter/db-reservation-app';
import { BackendChangeVisitData } from '@timeslotter/validation-schemas/forms/visit';

import { calculateVisitPartCancellationCost } from '@/utils/reservationUtils';

@Injectable()
export class VisitService {
  constructor(
    private companyService: CompanyService,
    private eventEmitter: EventEmitter2,
    @Inject(PRISMA_CLIENT) private readonly prisma: PrismaClient,
    private readonly bookingRulesService: BookingRulesService
  ) {}

  public async getAllVisits() {
    return await this.prisma.visit.findMany({
      include: {
        payment: {
          include: {
            servicePayments: true,
            serviceExtraRequirementPayments: true
          }
        }
      }
    });
  }

  public async getVisitById(id: VisitPart['id']) {
    const visit = await this.prisma.visit.findUnique({
      where: { id },
      include: {
        visitParts: visitPartWithEmployee,
        payment: {
          include: {
            servicePayments: true,
            serviceExtraRequirementPayments: true
          }
        }
      }
    });

    if (!visit) {
      throw new NotFoundException({
        message: `Visit with id=${id} not found`
      });
    }

    return visit;
  }

  public async changeVisitData(
    data: BackendChangeVisitData & { id: Visit['id'] },
    headers: Record<string, string>
  ) {
    const { id, startDate } = data;

    const { oldVisit, newVisit, clientData, companyData } =
      await this.prisma.$transaction(async (tx) => {
        const oldVisit = await tx.visit.findUnique({
          where: { id },
          include: {
            visitParts: visitPartWithEmployeeAndService,
            payment: {
              include: {
                servicePayments: true,
                serviceExtraRequirementPayments: true
              }
            }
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
            payment: {
              include: {
                servicePayments: true,
                serviceExtraRequirementPayments: true
              }
            },
            visitParts: visitPartWithEmployeeAndService,
            reservation: {
              include: {
                client: selectClientWithCompany
              }
            }
          }
        });

        const { client: clientData } = visit.reservation;
        const company =
          await this.companyService.getCompanyFromHeaders(headers);

        return { oldVisit, newVisit: visit, companyData: company, clientData };
      });

    this.eventEmitter.emit(
      visitEvent.dataChanged,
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

  public async cancelVisit(id: Visit['id'], headers: Record<string, string>) {
    const bookingRules =
      await this.bookingRulesService.getBookingRules(headers);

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
        // detergentsCost: isAtLeastOneDayBetween(
        //   new Date(),
        //   oldVisitData.visitParts[0]!.startDate
        // )
        //   ? 0
        //   : (oldVisitData.detergentsCost?.toNumber() ?? 0) / 2,
        canDateBeChanged: false,
        visitParts: {
          update: oldVisitData.visitParts.map((visitPart) => {
            return {
              where: { id: visitPart.id },
              data: {
                status: Status.CANCELLED,
                cost: calculateVisitPartCancellationCost(
                  visitPart,
                  bookingRules
                )
              }
            };
          })
        }
      },
      include: {
        visitParts: visitPartWithEmployeeAndService,
        reservation: {
          include: {
            client: selectClientWithCompany
          }
        },
        payment: {
          include: {
            servicePayments: true,
            serviceExtraRequirementPayments: true
          }
        }
      }
    });

    if (!cancelledVisit) {
      throw new NotFoundException({
        message: `Visit with id=${id} not found`
      });
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { reservation, ...cancelledVisitData } = cancelledVisit;

    const company = await this.companyService.getCompanyFromHeaders(headers);

    this.eventEmitter.emit(
      visitEvent.cancelled,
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
