import { PRISMA_CLIENT } from '@/tenancy/prisma/prisma.module';
import { includeServiceExtraRequirements } from '@/tenancy/prisma/prismaQuery';
import { Inject, Injectable } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import {
  PrismaClient,
  ServiceExtraRequirement
} from '@timeslotter/db-reservation-app';
import { type ParsedCreateServiceExtraRequirementData } from '@timeslotter/validation-schemas/forms/serviceExtraRequirement';

import type { AggregatedByTenantIdRequest } from '@/common/types';

import { simplifyServiceExtraRequirement } from '@/utils/services';

import { StripeProductService } from './stripe-product.service';
import { getNewPriceVersion } from './utils/stripeUtils';

export type AllServicesQueryOptions = {
  primaryOnly: boolean;
  includeEmployees: boolean;
};

@Injectable()
export class AdminServiceExtraRequirementsService {
  constructor(
    private readonly stripeProductService: StripeProductService,
    @Inject(PRISMA_CLIENT) private readonly prisma: PrismaClient,
    @Inject(REQUEST) private readonly req: AggregatedByTenantIdRequest
  ) {}

  public async getAllServiceExtraRequirements() {
    const serviceExtraRequirements =
      await this.prisma.serviceExtraRequirement.findMany(
        includeServiceExtraRequirements
      );

    return serviceExtraRequirements.map(simplifyServiceExtraRequirement);
  }

  public async createServiceExtraRequirement(
    data: ParsedCreateServiceExtraRequirementData
  ) {
    let newRequirement = await this.prisma.serviceExtraRequirement.create({
      data: {
        ...data,
        serviceExtraRequirementPrices: {
          create: {
            name: data.name,
            unitPrice: data.price,
            version: 1
          }
        }
      },
      ...includeServiceExtraRequirements
    });

    if (!newRequirement.price) {
      return newRequirement;
    }

    // update payment info for the created service if the payment gateway is configured
    const createdServiceExtraRequirementPaymentInfo =
      await this.stripeProductService.createServiceExtraRequirement(
        newRequirement,
        this.req.tenantId
      );

    if (createdServiceExtraRequirementPaymentInfo) {
      newRequirement =
        await this.stripeProductService.updateServiceExtraRequirementStripeProductId(
          newRequirement,
          createdServiceExtraRequirementPaymentInfo
        );
    }

    return simplifyServiceExtraRequirement(newRequirement);
  }

  public async getServiceExtraRequirementById(
    id: ServiceExtraRequirement['id']
  ) {
    const requirement = await this.prisma.serviceExtraRequirement.findUnique({
      where: { id },
      ...includeServiceExtraRequirements
    });

    if (!requirement) {
      return null;
    }

    return simplifyServiceExtraRequirement(requirement);
  }

  public async changeServiceExtraRequirementData(
    id: ServiceExtraRequirement['id'],
    data: ParsedCreateServiceExtraRequirementData
  ) {
    const existingRequirement =
      await this.prisma.serviceExtraRequirement.findUnique({
        where: { id },
        ...includeServiceExtraRequirements
      });

    if (!existingRequirement) {
      return null;
    }

    let updatedRequirement = await this.prisma.serviceExtraRequirement.update({
      where: { id },
      data: {
        ...data,
        serviceExtraRequirementPrices: data.price
          ? {
              create: {
                name: data.name,
                unitPrice: data.price,
                version: getNewPriceVersion(
                  existingRequirement.serviceExtraRequirementPrices
                )
              }
            }
          : undefined
      },
      ...includeServiceExtraRequirements
    });

    if (!updatedRequirement.price && !existingRequirement?.price) {
      return simplifyServiceExtraRequirement(updatedRequirement);
    }

    // update payment info for the created service if the payment gateway is configured
    const serviceExtraRequirementPaymentInfo =
      await this.stripeProductService.updateServiceExtraRequirement(
        existingRequirement,
        updatedRequirement,
        this.req.tenantId
      );

    if (serviceExtraRequirementPaymentInfo) {
      updatedRequirement =
        await this.stripeProductService.updateServiceExtraRequirementStripeProductId(
          updatedRequirement,
          serviceExtraRequirementPaymentInfo
        );
    }
    return simplifyServiceExtraRequirement(updatedRequirement);
  }
}
