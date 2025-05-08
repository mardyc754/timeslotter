import { Inject, Injectable, Logger } from '@nestjs/common';
import stripeModule from 'stripe';

import { ServiceWithUnit } from '@/common/prismaTypes';

import { STRIPE } from './constants';

@Injectable()
export class PaymentService {
  private logger = new Logger(PaymentService.name);

  constructor(@Inject(STRIPE) private readonly stripe: stripeModule) {}

  async createService(payload: ServiceWithUnit) {
    const { name } = payload;

    try {
      return await this.stripe.products.create({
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
  }

  async updateService(payload: ServiceWithUnit) {
    const { id, name, stripeProductId, unit } = payload;

    if (!stripeProductId) {
      this.logger.verbose(
        `Service ${id} does not have a Stripe product ID, creating service instead.`
      );

      return await this.createService(payload);
    }

    try {
      return await this.stripe.products.update(stripeProductId, {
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
  }
}
