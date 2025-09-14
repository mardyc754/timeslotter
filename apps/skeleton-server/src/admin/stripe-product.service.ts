import { StripeService } from '@/admin/stripe.service';
import { PRISMA_CLIENT } from '@/tenancy/prisma/prisma.module';
import { includeServiceExtraRequirements } from '@/tenancy/prisma/prismaQuery';
import { Inject, Injectable, Logger } from '@nestjs/common';
import {
  PrismaClient,
  ServiceExtraRequirement,
  ServiceExtraRequirementPrice
} from '@timeslotter/db-reservation-app';
import stripeModule, { Stripe } from 'stripe';

import {
  ServiceWithUnitAndExtraRequirements,
  getDefaultServiceExtraRequirementStripeData,
  getDefaultServiceStripeData
} from '@/utils/services';

import { getNewPriceVersion } from './utils/stripeUtils';

@Injectable()
export class StripeProductService {
  private logger = new Logger(StripeProductService.name);

  constructor(
    private readonly stripeService: StripeService,
    @Inject(PRISMA_CLIENT) private readonly prisma: PrismaClient
  ) {}

  private async handleStripeTransaction<T>(
    tenantId: string,
    callback: (stripe: stripeModule) => Promise<T>
  ) {
    const stripe = await this.stripeService.getStripe(tenantId);
    if (!stripe) {
      return null;
    }

    return await callback(stripe);
  }

  async createService(
    payload: ServiceWithUnitAndExtraRequirements,
    tenantId: string
  ) {
    return await this.handleStripeTransaction(tenantId, async (stripe) => {
      const { name } = payload;

      try {
        return await stripe.products.create({
          name,
          unit_label: payload.unit?.shortName,
          default_price_data: {
            currency: 'pln',
            unit_amount: (payload.unit?.price?.toNumber() ?? 0) * 100
          }
        });
      } catch (error) {
        this.logger.error(`Error creating service: ${error}`);
        throw error;
      }
    });
  }

  async createServiceExtraRequirement(
    payload: ServiceExtraRequirement,
    tenantId: string
  ) {
    return await this.handleStripeTransaction(tenantId, async (stripe) => {
      const { name } = payload;

      try {
        return await stripe.products.create({
          name,
          default_price_data: {
            currency: 'pln',
            unit_amount: (payload.price?.toNumber() ?? 0) * 100
          }
        });
      } catch (error) {
        this.logger.error(`Error creating service: ${error}`);
        throw error;
      }
    });
  }

  async updateServiceStripeProductId(
    createdService: ServiceWithUnitAndExtraRequirements,
    createdServicePaymentInfo: Stripe.Product
  ) {
    return await this.prisma.service.update({
      where: { id: createdService.id },
      data: {
        servicePrices: {
          create: {
            stripePriceId:
              createdServicePaymentInfo.default_price?.toString() ?? null,
            stripeProductId: createdServicePaymentInfo.id,
            unitPrice: createdService.unit?.price?.toString() ?? null,
            version: getNewPriceVersion(createdService.servicePrices ?? []) // Increment the version for the new price
          }
        }
      },
      include: {
        unit: true,
        serviceExtraRequirements: includeServiceExtraRequirements,
        servicePrices: true,
        frequencies: true
      }
    });
  }

  async updateServiceExtraRequirementStripeProductId(
    createdServiceExtraRequirement: ServiceExtraRequirement & {
      serviceExtraRequirementPrices?: ServiceExtraRequirementPrice[];
    },
    createdServicePaymentInfo: Stripe.Product
  ) {
    return await this.prisma.serviceExtraRequirement.update({
      where: { id: createdServiceExtraRequirement.id },
      data: {
        serviceExtraRequirementPrices: {
          create: {
            name: createdServiceExtraRequirement.name,
            stripePriceId:
              createdServicePaymentInfo.default_price?.toString() ?? null,
            stripeProductId: createdServicePaymentInfo.id,
            unitPrice: createdServiceExtraRequirement.price?.toString() ?? null,
            version: getNewPriceVersion(
              createdServiceExtraRequirement.serviceExtraRequirementPrices ?? []
            ) // Increment the version for the new price
          }
        }
      },
      ...includeServiceExtraRequirements
    });
  }

  async updateService(
    existingService: Omit<
      ServiceWithUnitAndExtraRequirements,
      'secondaryServices'
    >,
    payload: Omit<ServiceWithUnitAndExtraRequirements, 'secondaryServices'>,
    tenantId: string
  ) {
    return await this.handleStripeTransaction(tenantId, async (stripe) => {
      const { id, name, unit } = payload;

      const stripeData = getDefaultServiceStripeData(existingService);

      const { stripeProductId } = stripeData || {};

      if (!stripeProductId) {
        this.logger.verbose(
          `Service ${id} does not have a Stripe product ID, creating service instead.`
        );

        return await this.createService(payload, tenantId);
      }

      let stripePriceId = stripeData?.stripePriceId;

      // if the unit price has changed, create a new default price
      if (existingService.unit?.price.toString() !== unit?.price.toString()) {
        stripePriceId = (
          await stripe.prices.create({
            product: stripeProductId,
            unit_amount: (unit?.price?.toNumber() ?? 0) * 100,
            currency: 'pln'
          })
        ).id;
      }

      try {
        return await stripe.products.update(stripeProductId, {
          name: name,
          unit_label: payload.unit?.shortName,
          default_price: stripePriceId ?? undefined
        });
      } catch (error) {
        this.logger.error(`Error updating service: ${error}`);
        throw error;
      }
    });
  }

  async updateServiceExtraRequirement(
    existingRequirement: ServiceExtraRequirement & {
      serviceExtraRequirementPrices?: ServiceExtraRequirementPrice[];
    },
    payload: ServiceExtraRequirement,
    tenantId: string
  ) {
    return await this.handleStripeTransaction(tenantId, async (stripe) => {
      const { id, name, price } = payload;

      const stripeData =
        getDefaultServiceExtraRequirementStripeData(existingRequirement);

      const { stripeProductId, stripePriceId: oldPriceId } = stripeData || {};

      if (!stripeProductId) {
        this.logger.verbose(
          `Service Extra Requirement ${id} does not have a Stripe product ID, creating service instead.`
        );

        return await this.createServiceExtraRequirement(payload, tenantId);
      }

      try {
        let stripePriceId = oldPriceId;

        // if the unit price has changed, create a new default price
        if (existingRequirement?.price?.toString() !== price?.toString()) {
          stripePriceId = (
            await stripe.prices.create({
              product: stripeProductId,
              unit_amount: (price?.toNumber() ?? 0) * 100,
              currency: 'pln'
            })
          ).id;
        }

        return await stripe.products.update(stripeProductId, {
          name: name,
          default_price: stripePriceId ?? undefined
        });
      } catch (error) {
        this.logger.error(`Error updating service: ${error}`);
        throw error;
      }
    });
  }
}
