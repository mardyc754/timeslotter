import { StripeService } from '@/admin/stripe.service';
import { PRISMA_CLIENT } from '@/tenant/tenant.module';
import { Inject, Injectable, Logger } from '@nestjs/common';
import { PrismaClient, Service, ServiceExtraRequirement } from '@prisma/client';
import stripeModule, { Stripe } from 'stripe';

import { ServiceWithUnitAndExtraRequirements } from '@/utils/services';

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
    createdService: Service,
    createdServicePaymentInfo: Stripe.Product
  ) {
    return await this.prisma.service.update({
      where: { id: createdService.id },
      data: {
        stripeProductId: createdServicePaymentInfo.id,
        unit: {
          update: {
            stripePriceId:
              createdServicePaymentInfo.default_price?.toString() ?? null
          }
        }
      },
      // ...serviceWithUnit
      include: {
        unit: true,
        serviceExtraRequirements: true
      }
    });
  }

  async updateServiceExtraRequirementStripeProductId(
    createdServiceExtraRequirement: ServiceExtraRequirement,
    createdServicePaymentInfo: Stripe.Product
  ) {
    return await this.prisma.serviceExtraRequirement.update({
      where: { id: createdServiceExtraRequirement.id },
      data: {
        stripeProductId: createdServicePaymentInfo.id,
        stripePriceId:
          createdServicePaymentInfo.default_price?.toString() ?? null
      }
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
      const { id, name, stripeProductId, unit } = payload;

      if (!stripeProductId) {
        this.logger.verbose(
          `Service ${id} does not have a Stripe product ID, creating service instead.`
        );

        return await this.createService(payload, tenantId);
      }

      let stripePriceId = unit?.stripePriceId;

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
    existingRequirement: ServiceExtraRequirement | null,
    payload: ServiceExtraRequirement,
    tenantId: string
  ) {
    return await this.handleStripeTransaction(tenantId, async (stripe) => {
      const {
        id,
        name,
        stripeProductId,
        stripePriceId: oldPriceId,
        price
      } = payload;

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
