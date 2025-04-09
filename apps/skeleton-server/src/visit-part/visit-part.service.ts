import { VisitPartCancelledEvent } from '@/notification/events/visit-part-cancelled.event';
import { Injectable, NotFoundException } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Reservation, Status, type Visit, VisitPart } from '@prisma/client';
import { omit } from 'lodash';

import { PrismaService } from '@/common/prisma.service';

import { selectEmployee, serviceWithUnit } from '@/queries/serviceQuery';

@Injectable()
export class VisitPartService {
  constructor(
    private prisma: PrismaService,
    private eventEmitter: EventEmitter2
  ) {}

  public async getVisitPartById(id: VisitPart['id']) {
    const visitPart = await this.prisma.visitPart.findUnique({
      where: { id },
      include: {
        visit: {
          select: {
            detergentsCost: true
          }
        },
        employee: selectEmployee
      }
    });

    if (!visitPart) {
      throw new NotFoundException({
        message: `Visit part with id=${id} not found`
      });
    }

    return {
      ...omit(visitPart, 'employeeService', 'visit'),
      includeDetergents: visitPart.visit.detergentsCost.toNumber() > 0,
      employee: omit(visitPart.employee, 'password')
    };
  }

  public async cancelVisitPart(id: VisitPart['id']) {
    const canceledVisitPart = await this.prisma.visitPart.update({
      where: { id },
      data: {
        status: Status.CANCELLED,
        cost: 0
      },
      include: {
        visit: {
          select: {
            detergentsCost: true,
            reservation: {
              select: {
                name: true,
                client: {
                  select: {
                    id: true,
                    email: true,
                    companyId: true,
                    company: true,
                    firstName: true,
                    lastName: true,
                    phone: true
                  }
                }
              }
            }
          }
        },
        employee: selectEmployee,
        service: serviceWithUnit
      }
    });

    if (!canceledVisitPart) {
      throw new NotFoundException({
        message: `Visit part with id=${id} not found`
      });
    }

    const {
      client: { company: companyData, ...clientData },
      name: reservationName
    } = canceledVisitPart.visit.reservation;

    this.eventEmitter.emit(
      'visitPart.cancelled',
      new VisitPartCancelledEvent(
        clientData,
        canceledVisitPart,
        reservationName,
        companyData
      )
    );

    return {
      ...omit(canceledVisitPart, 'employeeService', 'visit', 'service'),
      includeDetergents: canceledVisitPart.visit.detergentsCost.toNumber() > 0,
      employee: canceledVisitPart.employee
    };
  }

  public async getVisitPartsByReservationId(
    reservationId: Reservation['id'],
    status?: Status
  ) {
    return await this.prisma.visitPart.findMany({
      where: { visit: { reservationId }, status },
      include: {
        visit: {
          select: {
            detergentsCost: true
          }
        },
        employee: selectEmployee
      },
      orderBy: { startDate: 'asc' }
    });
  }

  public async getVisitPartsByVisitId(
    visitId: Visit['id'],
    status?: VisitPart['status']
  ) {
    return await this.prisma.visitPart.findMany({
      where: { visitId, status },
      include: {
        visit: {
          select: {
            detergentsCost: true
          }
        },

        employee: selectEmployee
      },
      orderBy: { startDate: 'asc' }
    });
  }

  public async getVisitPartsFromReservations(
    reservationIds: Array<Reservation['id']>,
    status?: Status
  ) {
    return await this.prisma.visitPart.findMany({
      where: { visit: { reservationId: { in: reservationIds } }, status },
      include: {
        visit: {
          select: {
            detergentsCost: true
          }
        },
        employee: selectEmployee
      },
      orderBy: { startDate: 'asc' }
    });
  }
}
