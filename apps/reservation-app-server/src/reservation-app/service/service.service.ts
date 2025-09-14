import { BookingRulesService } from '@/tenancy/booking-rules/booking-rules.service';
import { PRISMA_CLIENT } from '@/tenancy/prisma/prisma.module';
import {
  employeeData,
  getSingleServiceData,
  includeServiceExtraRequirements,
  serviceEmployees,
  serviceUnit,
  visitPartTimeframe
} from '@/tenancy/prisma/prismaQuery';
import { Inject, Injectable } from '@nestjs/common';
import { PrismaClient, type Service } from '@timeslotter/db-reservation-app';
import type { ServicesWorkingHoursOptions } from '@timeslotter/validation-schemas/forms/employee';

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
    private readonly bookingRulesService: BookingRulesService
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
    const bookingRules = await this.bookingRulesService.getBookingRules();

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
