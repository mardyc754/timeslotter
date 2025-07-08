import { StripeService } from '@/payment/stripe.service';
import { ADMIN_PRISMA_CLIENT } from '@/tenant/tenant.module';
import { Inject, Injectable, Logger } from '@nestjs/common';
import { PrismaClient, Service } from '@prisma/client';
import stripeModule, { Stripe } from 'stripe';

import { serviceWithUnit } from '@/common/prismaQuery';

import { Company } from '@/schemas/company';

import { ServiceWithUnit } from '@/utils/services';

@Injectable()
export class StripeProductService {
  private logger = new Logger(StripeProductService.name);

  constructor(
    private readonly stripeService: StripeService,
    @Inject(ADMIN_PRISMA_CLIENT) private readonly prisma: PrismaClient
  ) {}

  private async handleStripeTransaction<T>(
    companyId: Company['id'],
    callback: (stripe: stripeModule) => Promise<T>
  ) {
    const stripe = await this.stripeService.getStripe(companyId);
    if (!stripe) {
      return null;
    }

    return await callback(stripe);
  }

  async createService(payload: ServiceWithUnit, companyId: Company['id']) {
    return await this.handleStripeTransaction(companyId, async (stripe) => {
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

  async updateStripeProductId(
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
      ...serviceWithUnit
    });
  }

  async updateService(payload: ServiceWithUnit, companyId: Company['id']) {
    return await this.handleStripeTransaction(companyId, async (stripe) => {
      const { id, name, stripeProductId, unit } = payload;

      if (!stripeProductId) {
        this.logger.verbose(
          `Service ${id} does not have a Stripe product ID, creating service instead.`
        );

        return await this.createService(payload, companyId);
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
}
