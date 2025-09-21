import { StripeProductService } from '@/admin/stripe-product.service';
import { PRISMA_CLIENT } from '@/tenancy/prisma/prisma.module';
import {
  getSingleServiceData,
  includeServiceExtraRequirements,
  serviceEmployees,
  serviceUnit
} from '@/tenancy/prisma/prismaQuery';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { PrismaClient, type Service } from '@timeslotter/db-reservation-app';
import {
  BackendChangeServiceData,
  BackendCreateServiceData
} from '@timeslotter/validation-schemas/forms/service';

import type { AggregatedByTenantIdRequest } from '@/common/types';

import { getResponseServiceData } from '@/utils/services';

import { getNewPriceVersion } from './utils/stripeUtils';

export type AllServicesQueryOptions = {
  primaryOnly: boolean;
  includeEmployees: boolean;
};

@Injectable()
export class AdminServiceService {
  constructor(
    private readonly stripeProductService: StripeProductService,
    @Inject(PRISMA_CLIENT) private readonly prisma: PrismaClient,
    @Inject(REQUEST) private readonly req: AggregatedByTenantIdRequest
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
            employees: serviceEmployees,
            serviceExtraRequirements: includeServiceExtraRequirements,
            frequencies: true
          },
          orderBy: {
            id: 'desc'
          }
        })
      : await this.prisma.service.findMany({
          where: options?.primaryOnly ? { isPrimary: true } : undefined,
          include: {
            ...serviceUnit,
            serviceExtraRequirements: includeServiceExtraRequirements,
            frequencies: true
          },
          orderBy: {
            id: 'desc'
          }
        });

    return services.map((service) => getResponseServiceData(service));
  }

  // admin only
  public async createService(data: BackendCreateServiceData) {
    const { unit, secondaryServices, frequencies, ...otherData } = data;

    const unitCreationQuery = unit
      ? {
          unit: {
            create: unit
          }
        }
      : undefined;

    let createdService = await this.prisma.$transaction(async (tx) => {
      const selectedFrequencies = await this.prisma.frequency.findMany({
        where: { id: { in: frequencies } }
      });

      return await tx.service.create({
        data: {
          ...otherData,
          ...unitCreationQuery,
          secondaryServices: {
            connect: secondaryServices?.map((id) => ({ id })) ?? []
          },
          frequencies: {
            connect: selectedFrequencies.map((frequency) => ({
              id: frequency.id
            }))
          },
          serviceExtraRequirements: {
            connect: data.serviceExtraRequirements?.map((id) => ({ id })) ?? []
          },
          servicePrices: {
            create: {
              stripePriceId: null,
              stripeProductId: null,
              unitPrice: unit?.price ? unit.price.toString() : null,
              version: 1
            }
          }
        },
        include: {
          ...serviceUnit,
          serviceExtraRequirements: includeServiceExtraRequirements,
          servicePrices: true,
          frequencies: true
        }
      });
    });

    // update payment info for the created service if the payment gateway is configured
    const createdServicePaymentInfo =
      await this.stripeProductService.createService(
        createdService,
        this.req.tenantId
      );

    if (createdServicePaymentInfo) {
      createdService =
        await this.stripeProductService.updateServiceStripeProductId(
          createdService,
          createdServicePaymentInfo
        );
    }

    return createdService;
  }

  // admin only
  public async changeServiceData(
    id: Service['id'],
    data: BackendChangeServiceData
  ) {
    const existingService = await this.prisma.service.findUnique({
      where: { id },
      include: {
        ...serviceUnit,
        frequencies: true,
        secondaryServices: true,
        serviceExtraRequirements: includeServiceExtraRequirements,
        servicePrices: true
      }
    });

    if (!existingService) {
      throw new NotFoundException('Service with given id not found');
    }

    const frequenciesToConnect = data.frequencies?.filter(
      (value) =>
        !existingService.frequencies.map(({ id }) => id).includes(value)
    );

    const frequenciesToDisconnect = existingService.frequencies.filter(
      (value) => !(data.frequencies as number[] | undefined)?.includes(value.id)
    );

    const secondaryServicesToConnect = data.secondaryServices?.filter(
      (id) =>
        !existingService.secondaryServices.map(({ id }) => id).includes(id)
    );

    const secondaryServicesToDisconnect =
      existingService.secondaryServices.filter(
        ({ id }) => !data.secondaryServices?.includes(id)
      );

    const serviceExtraRequirementsToConnect =
      data.serviceExtraRequirements?.filter(
        (id) =>
          !existingService.serviceExtraRequirements
            .map(({ id }) => id)
            .includes(id)
      );

    const serviceExtraRequirementsToDisconnect =
      existingService.serviceExtraRequirements.filter(
        ({ id }) => !data.serviceExtraRequirements?.includes(id)
      );

    const servicePrices = existingService.servicePrices ?? [];
    servicePrices.sort((a, b) => b.version - a.version);

    let service = await this.prisma.service.update({
      where: { id },
      data: {
        name: data.name,
        isPrimary: data.isPrimary,
        minCostIfPrimary: data.minCostIfPrimary,
        orderedInUnits: data.orderedInUnits,
        minNumberOfUnitsIfPrimary: data.minNumberOfUnitsIfPrimary,
        frequencies: {
          connect: frequenciesToConnect?.map((id) => ({ id })),
          disconnect: frequenciesToDisconnect.map(({ id }) => ({ id }))
        },
        unit: {
          update: data.unit
        },
        secondaryServices: {
          connect: secondaryServicesToConnect?.map((id) => ({ id })),
          disconnect: secondaryServicesToDisconnect.map(({ id }) => ({ id }))
        },
        serviceExtraRequirements: {
          connect: serviceExtraRequirementsToConnect?.map((id) => ({ id })),
          disconnect: serviceExtraRequirementsToDisconnect.map(({ id }) => ({
            id
          }))
        },
        servicePrices: {
          create:
            existingService.unit?.price !== data.unit?.price
              ? {
                  stripePriceId: servicePrices[0]?.stripePriceId ?? null,
                  stripeProductId: servicePrices[0]?.stripeProductId ?? null,
                  unitPrice: data.unit?.price
                    ? data.unit.price.toString()
                    : null,
                  version: getNewPriceVersion(
                    existingService.servicePrices ?? []
                  ) // Increment the version for the new price
                }
              : undefined
        }
      },
      include: {
        ...serviceUnit,
        serviceExtraRequirements: includeServiceExtraRequirements,
        servicePrices: true,
        frequencies: true
      }
    });

    // update payment info for the created service if the payment gateway is configured
    const servicePaymentInfo = await this.stripeProductService.updateService(
      existingService,
      service,
      this.req.tenantId
    );

    if (
      servicePaymentInfo &&
      servicePaymentInfo?.default_price !== servicePrices[0]?.stripePriceId
    ) {
      service = await this.stripeProductService.updateServiceStripeProductId(
        service,
        servicePaymentInfo
      );
    }

    return getResponseServiceData(service);
  }

  public async deleteService(id: Service['id']) {
    const service = await this.prisma.service.delete({ where: { id } });
    return service;
  }
}
