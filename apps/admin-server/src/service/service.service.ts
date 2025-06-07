import { DynamicDbService } from '@/dynamic-db/dynamic-db.service';
import { StripeProductService } from '@/payment/stripe-product.service';
import { Injectable, NotFoundException } from '@nestjs/common';
import { type Service } from '@prisma/admin-client';

import type { ServicesWorkingHoursOptions } from '@/schemas/employee';
import {
  ChangeServiceData,
  CreateServiceData
} from '@/schemas/typesOfCleaning';

import {
  employeeData,
  getSingleServiceData,
  serviceUnit,
  visitPartTimeframe
} from '@/queries/serviceQuery';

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
    private skeletonPrisma: DynamicDbService,
    private readonly stripeProductService: StripeProductService
  ) {}

  public async getServiceById(id: Service['id']) {
    // TODO: hardcode userId for now, need to get it from the request context
    const prisma = await this.skeletonPrisma.getClient(1);

    const service = await prisma.service.findUnique(getSingleServiceData(id));
    return service ? getResponseServiceData(service) : null;
  }

  public async getAllServices(options?: Partial<AllServicesQueryOptions>) {
    const prisma = await this.skeletonPrisma.getClient(1);

    const services = options?.includeEmployees
      ? await prisma.service.findMany({
          where: options?.primaryOnly ? { isPrimary: true } : undefined,
          include: {
            ...serviceUnit,
            employees: {
              select: {
                ...employeeData
              }
            }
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

  // admin only
  public async createService(data: CreateServiceData) {
    const { unit, secondaryServices, frequencies, ...otherData } = data;

    const unitCreationQuery = unit
      ? {
          unit: {
            create: unit
          }
        }
      : undefined;

    const prisma = await this.skeletonPrisma.getClient(1);

    let createdService = await prisma.$transaction(async (tx) => {
      const selectedFrequencies = await prisma.frequency.findMany({
        where: { value: { in: frequencies } }
      });

      return await tx.service.create({
        data: {
          ...otherData,
          ...unitCreationQuery,
          company: {
            connect: { id: 1 }
          },
          secondaryServices: {
            connect: secondaryServices?.map((id) => ({ id })) ?? []
          },
          frequencies: {
            connect: selectedFrequencies.map((frequency) => ({
              id: frequency.id
            }))
          }
        },
        include: {
          ...serviceUnit
        }
      });
    });

    // update payment info for the created service if the payment gateway is configured
    const createdServicePaymentInfo =
      await this.stripeProductService.createService(createdService, 1);

    if (createdServicePaymentInfo) {
      createdService = await this.stripeProductService.updateStripeProductId(
        createdService,
        createdServicePaymentInfo
      );
    }

    return createdService;
  }

  // admin only
  public async changeServiceData(id: Service['id'], data: ChangeServiceData) {
    const prisma = await this.skeletonPrisma.getClient(1);

    const existingService = await prisma.service.findUnique({
      where: { id },
      include: {
        ...serviceUnit,
        frequencies: true,
        secondaryServices: true,
        company: {
          select: {
            id: true
          }
        }
      }
    });

    if (!existingService) {
      throw new NotFoundException('Service with given id not found');
    }

    const frequenciesToConnect = data.frequencies?.filter(
      (value) =>
        !existingService.frequencies.map(({ value }) => value).includes(value)
    );

    const frequenciesToDisconnect = existingService.frequencies.filter(
      (value) => !data.frequencies?.includes(value.value)
    );

    const secondaryServicesToConnect = data.secondaryServices?.filter(
      (id) =>
        !existingService.secondaryServices.map(({ id }) => id).includes(id)
    );

    const secondaryServicesToDisconnect =
      existingService.secondaryServices.filter(
        ({ id }) => !data.secondaryServices?.includes(id)
      );

    let service = await prisma.service.update({
      where: { id },
      data: {
        name: data.name,
        isPrimary: data.isPrimary,
        detergentsCost: data.detergentsCost,
        minCostIfPrimary: data.minCostIfPrimary,
        minNumberOfUnitsIfPrimary: data.minNumberOfUnitsIfPrimary,
        frequencies: {
          connect: frequenciesToConnect?.map((value) => ({ value })),
          disconnect: frequenciesToDisconnect.map(({ id }) => ({ id }))
        },
        unit: {
          update: data.unit
        },
        secondaryServices: {
          connect: secondaryServicesToConnect?.map((id) => ({ id })),
          disconnect: secondaryServicesToDisconnect.map(({ id }) => ({ id }))
        }
      },
      include: {
        ...serviceUnit
      }
    });

    // update payment info for the created service if the payment gateway is configured
    const servicePaymentInfo = await this.stripeProductService.updateService(
      service,
      existingService.company.id
    );

    if (servicePaymentInfo) {
      service = await this.stripeProductService.updateStripeProductId(
        service,
        servicePaymentInfo
      );
    }

    return getResponseServiceData(service);
  }

  public async getAllServicesBusyHours(options?: ServicesWorkingHoursOptions) {
    const prisma = await this.skeletonPrisma.getClient(1);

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

  public async deleteService(id: Service['id']) {
    const prisma = await this.skeletonPrisma.getClient(1);

    const service = await prisma.service.delete({ where: { id } });
    return service;
  }
}
