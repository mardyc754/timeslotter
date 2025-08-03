import { PRISMA_CLIENT } from '@/tenant/tenant.module';
import { Inject, Injectable } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { PrismaClient, ServiceExtraRequirement } from '@prisma/client';
import { type ParsedCreateServiceExtraRequirementData } from '@timeslotter/validation-schemas/forms/serviceExtraRequirement';

import { StripeProductService } from './stripe-product.service';

export type AllServicesQueryOptions = {
  primaryOnly: boolean;
  includeEmployees: boolean;
};

@Injectable()
export class AdminServiceExtraRequirementsService {
  constructor(
    private readonly stripeProductService: StripeProductService,
    @Inject(PRISMA_CLIENT) private readonly prisma: PrismaClient,
    @Inject(REQUEST) private readonly req: { tenantId: string; url: string }
  ) {}

  public async getAllServiceExtraRequirements() {
    const serviceExtraRequirements =
      await this.prisma.serviceExtraRequirement.findMany();

    return serviceExtraRequirements;
  }

  public async createServiceExtraRequirement(
    data: ParsedCreateServiceExtraRequirementData
  ) {
    let newRequirement = await this.prisma.serviceExtraRequirement.create({
      data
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

    return newRequirement;
  }

  public async getServiceExtraRequirementById(
    id: ServiceExtraRequirement['id']
  ) {
    const requirement = await this.prisma.serviceExtraRequirement.findUnique({
      where: { id }
    });

    return requirement;
  }

  public async changeServiceExtraRequirementData(
    id: ServiceExtraRequirement['id'],
    data: ParsedCreateServiceExtraRequirementData
  ) {
    const existingRequirement =
      await this.prisma.serviceExtraRequirement.findUnique({
        where: { id }
      });

    let updatedRequirement = await this.prisma.serviceExtraRequirement.update({
      where: { id },
      data
    });

    if (!updatedRequirement.price && !existingRequirement?.price) {
      return updatedRequirement;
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
    return updatedRequirement;
  }
}
