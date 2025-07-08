import { CompanyService } from '@/company/company.service';
import { VisitPartCancelledEvent } from '@/notification/events/visit-part-cancelled.event';
import { ADMIN_PRISMA_CLIENT } from '@/tenant/tenant.module';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { PrismaClient, Status, VisitPart } from '@prisma/client';
import { omit } from 'lodash';

import {
  selectClientWithCompany,
  selectEmployee,
  serviceWithUnit
} from '@/common/prismaQuery';

@Injectable()
export class AdminVisitPartService {
  constructor(
    private companyService: CompanyService,
    private eventEmitter: EventEmitter2,
    @Inject(ADMIN_PRISMA_CLIENT) private readonly prisma: PrismaClient
  ) {}

  public async getVisitPartById(id: VisitPart['id']) {
    const visitPart = await this.prisma.visitPart.findUnique({
      where: { id },
      include: {
        // visit: {
        //   select: {
        //     detergentsCost: true
        //   }
        // },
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
      // includeDetergents: visitPart.visit.detergentsCost.toNumber() > 0,
      employee: omit(visitPart.employee, 'password')
    };
  }

  public async cancelVisitPart(
    id: VisitPart['id'],
    headers: Record<string, string>
  ) {
    const canceledVisitPart = await this.prisma.visitPart.update({
      where: { id },
      data: {
        status: Status.CANCELLED,
        cost: 0
      },
      include: {
        visit: {
          select: {
            // detergentsCost: true,
            reservation: {
              select: {
                name: true,
                client: selectClientWithCompany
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

    const companyData =
      await this.companyService.getCompanyFromHeaders(headers);

    const { client: clientData, name: reservationName } =
      canceledVisitPart.visit.reservation;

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
      // includeDetergents: canceledVisitPart.visit.detergentsCost.toNumber() > 0,
      employee: canceledVisitPart.employee
    };
  }
}
