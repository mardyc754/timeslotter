import { DynamicDbService } from '@/dynamic-db/dynamic-db.service';
import { Injectable, NotFoundException } from '@nestjs/common';
import { Status, VisitPart } from '@timeslotter/skeleton-db';
import { omit } from 'lodash';

import { selectEmployee } from '@/queries/serviceQuery';

@Injectable()
export class VisitPartService {
  constructor(private skeletonPrisma: DynamicDbService) {}

  public async getVisitPartById(id: VisitPart['id']) {
    const prisma = await this.skeletonPrisma.getClient(1);

    const visitPart = await prisma.visitPart.findUnique({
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
    const prisma = await this.skeletonPrisma.getClient(1);

    const canceledVisitPart = await prisma.visitPart.update({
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

    if (!canceledVisitPart) {
      throw new NotFoundException({
        message: `Visit part with id=${id} not found`
      });
    }

    return {
      ...omit(canceledVisitPart, 'employeeService', 'visit'),
      includeDetergents: canceledVisitPart.visit.detergentsCost.toNumber() > 0,
      employee: canceledVisitPart.employee
    };
  }
}
