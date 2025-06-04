import { Injectable } from '@nestjs/common';
import { Status, VisitPart } from '@prisma/admin-client';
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
}
