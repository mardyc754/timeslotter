import { Injectable } from '@nestjs/common';
import { Reservation, Status, type Visit, VisitPart } from '@prisma/client';
import { omit } from 'lodash';

import { PrismaService } from '@/common/prisma.service';

import { selectEmployee } from '@/queries/serviceQuery';

@Injectable()
export class VisitPartService {
  constructor(private prisma: PrismaService) {}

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

    return visitPart
      ? {
          ...omit(visitPart, 'employeeService', 'visit'),
          includeDetergents: visitPart.visit.detergentsCost.toNumber() > 0,
          employee: omit(visitPart.employee, 'password')
        }
      : null;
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
            detergentsCost: true
          }
        },
        employee: selectEmployee
      }
    });

    return {
      ...omit(canceledVisitPart, 'employeeService', 'visit'),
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
