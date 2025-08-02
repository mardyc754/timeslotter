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
    payload: ServiceWithUnitAndExtraRequirements,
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

      try {
        return await stripe.products.update(stripeProductId, {
          name: name,
          unit_label: payload.unit?.shortName,
          default_price: unit?.stripePriceId ?? undefined

          // default_price_data: {
          //   currency: 'pln',
          //   unit_amount: (payload.serviceUnit?.price?.toNumber() ?? 0) * 100
          // }
        });
      } catch (error) {
        this.logger.error(`Error updating service: ${error}`);
        throw error;
      }
    });
  }

  async updateServiceExtraRequirement(
    payload: ServiceExtraRequirement,
    tenantId: string
  ) {
    return await this.handleStripeTransaction(tenantId, async (stripe) => {
      const { id, name, stripeProductId, stripePriceId } = payload;

      if (!stripeProductId) {
        this.logger.verbose(
          `Service Extra Requirement ${id} does not have a Stripe product ID, creating service instead.`
        );

        return await this.createServiceExtraRequirement(payload, tenantId);
      }

      try {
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
