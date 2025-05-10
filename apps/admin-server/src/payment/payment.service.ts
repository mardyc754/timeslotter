import { Injectable, Logger } from '@nestjs/common';
import { Company } from '@prisma/client';
import { decrypt } from '@timeslotter/cryptography';
import stripeModule from 'stripe';

import { PrismaService } from '@/common/prisma.service';
import { ServiceWithUnit } from '@/common/prismaTypes';

@Injectable()
export class PaymentService {
  private logger = new Logger(PaymentService.name);

  constructor(private prisma: PrismaService) {}

  private async getStripe(companyId: Company['id']) {
    const stripeGatewayConfig = await this.prisma.stripeGatewayConfig.findFirst(
      {
        where: {
          companyId
        }
      }
    );

    if (!stripeGatewayConfig) {
      this.logger.error(
        `Stripe gateway config not found for company ${companyId}`
      );
      return null;
    }

    return new stripeModule(decrypt(stripeGatewayConfig.stripeSecretKey));
  }

  async createService(payload: ServiceWithUnit, companyId: Company['id']) {
    const stripe = await this.getStripe(companyId);
    if (!stripe) {
      return null;
    }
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
  }

  async updateService(payload: ServiceWithUnit, companyId: Company['id']) {
    const stripe = await this.getStripe(companyId);
    if (!stripe) {
      return null;
    }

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
  }
}
