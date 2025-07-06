import { DynamicDbService } from '@/dynamic-db/dynamic-db.service';
import { Injectable } from '@nestjs/common';
import { type Service } from '@prisma/client';

import {
  employeeData,
  getSingleServiceData,
  serviceEmployees,
  serviceUnit,
  visitPartTimeframe
} from '@/common/prismaQuery';

import type { ServicesWorkingHoursOptions } from '@/schemas/employee';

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
  constructor(private prisma: DynamicDbService) {}

  public async getServiceById(id: Service['id'], databaseURL: string) {
    const prisma = await this.prisma.getClient(databaseURL);

    const service = await prisma.service.findUnique(getSingleServiceData(id));
    return service ? getResponseServiceData(service) : null;
  }

  public async getAllServices(
    databaseURL: string,
    options?: Partial<AllServicesQueryOptions>
  ) {
    const prisma = await this.prisma.getClient(databaseURL);

    const services = options?.includeEmployees
      ? await prisma.service.findMany({
          where: options?.primaryOnly ? { isPrimary: true } : undefined,
          include: {
            ...serviceUnit,
            employees: serviceEmployees
          }
        })
      : await prisma.service.findMany({
          where: options?.primaryOnly ? { isPrimary: true } : undefined,
          include: {
            ...serviceUnit
          }
        });

    return services.map((service) => getResponseServiceData(service));
  }

  public async getAllServicesBusyHours(
    databaseUrl: string,
    options?: ServicesWorkingHoursOptions
  ) {
    const prisma = await this.prisma.getClient(databaseUrl);

    const periodParams = options?.period?.split('-');

    const year = periodParams?.[0] ? parseInt(periodParams[0]) : undefined;
    const month = periodParams?.[1] ? parseInt(periodParams[1]) : undefined;

    const cyclicRanges = getCyclicDateRanges(year, month, options?.frequency);

    const employees = await prisma.employee.findMany({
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
      getEmployeesBusyHoursData(employees, cyclicRanges, options?.frequency);

    return {
      employees: employeesWithWorkingHours,
      busyHours: timeslotsIntersection(flattenedEmployeeVisitParts)
    };
  }
}
