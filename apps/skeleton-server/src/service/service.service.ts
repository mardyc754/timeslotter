import { BookingRulesService } from '@/company/booking-rules/booking-rules.service';
import { PRISMA_CLIENT } from '@/tenant/tenant.module';
import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { PrismaClient, type Service } from '@timeslotter/skeleton-db';
import type { ServicesWorkingHoursOptions } from '@timeslotter/validation-schemas/forms/employee';

import {
  employeeData,
  getSingleServiceData,
  includeServiceExtraRequirements,
  serviceEmployees,
  serviceUnit,
  visitPartTimeframe
} from '@/common/prismaQuery';

import { getResponseServiceData } from '@/utils/services';
import { getCyclicDateRanges } from '@/utils/timeslotUtils';
import {
  getEmployeesBusyHoursData,
  timeslotsIntersection
} from '@/utils/timeslotUtils';

export type AllServicesQueryOptions = {
  primaryOnly: boolean;
  includeEmployees: boolean;
};

@Injectable()
export class ServiceService {
  constructor(
    @Inject(PRISMA_CLIENT) private readonly prisma: PrismaClient,
    private bookingRulesService: BookingRulesService,
    @Inject(REQUEST) private readonly req: { tenantId: string; url: string }
  ) {}

  public async getServiceById(id: Service['id']) {
    const service = await this.prisma.service.findUnique(
      getSingleServiceData(id)
    );
    return service ? getResponseServiceData(service) : null;
  }

  public async getAllServices(options?: Partial<AllServicesQueryOptions>) {
    const services = options?.includeEmployees
      ? await this.prisma.service.findMany({
          where: options?.primaryOnly ? { isPrimary: true } : undefined,
          include: {
            ...serviceUnit,
            servicePrices: true,
            employees: serviceEmployees,
            serviceExtraRequirements: includeServiceExtraRequirements
          },
          orderBy: {
            id: 'asc'
          }
        })
      : await this.prisma.service.findMany({
          where: options?.primaryOnly ? { isPrimary: true } : undefined,
          include: {
            ...serviceUnit,
            serviceExtraRequirements: includeServiceExtraRequirements
          },
          orderBy: {
            id: 'asc'
          }
        });
    return services.map((service) => getResponseServiceData(service));
  }

  public async getAllServicesBusyHours(options?: ServicesWorkingHoursOptions) {
    const bookingRules =
      await this.bookingRulesService.getBookingRulesByTenantId(
        this.req.tenantId
      );

    if (!bookingRules) {
      throw new BadRequestException(
        'Cannot determine busy hours - booking rules not defined'
      );
    }

    const periodParams = options?.period?.split('-');
    const year = periodParams?.[0] ? parseInt(periodParams[0]) : undefined;
    const month = periodParams?.[1] ? parseInt(periodParams[1]) : undefined;
    const cyclicRanges = getCyclicDateRanges(
      year,
      month,
      options?.reoccurrence,
      options?.reoccurrenceType
    );
    const employees = await this.prisma.employee.findMany({
      where: {
        services: { some: { id: { in: options?.serviceIds } } }
      },
      select: {
        ...employeeData,
        services: {
          include: {
            visitParts: {
              ...visitPartTimeframe(cyclicRanges)
            }
          }
        }
      }
    });
    const { employeesWithWorkingHours, flattenedEmployeeVisitParts } =
      getEmployeesBusyHoursData(
        employees,
        cyclicRanges,
        bookingRules,
        options?.reoccurrence,
        options?.reoccurrenceType
      );
    return {
      employees: employeesWithWorkingHours,
      busyHours: timeslotsIntersection(flattenedEmployeeVisitParts)
    };
  }
}
