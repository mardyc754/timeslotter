import { StripeServiceConnectionService } from '@/skeleton/stripe/stripe-service-connection.service';
import { Injectable } from '@nestjs/common';
import { Company } from '@prisma/admin-client';
import { decrypt, encrypt } from '@timeslotter/cryptography';

import { PrismaService } from '@/common/prisma.service';

import { PaymentGatewayConfigData } from '@/schemas/company';

@Injectable()
export class PaymentGatewayService {
  constructor(
    private prisma: PrismaService,
    private paymentService: StripeServiceConnectionService
  ) {}

  public async getStripeGatewayConfig(id: Company['id']) {
    const gatewayConfig = await this.prisma.stripeGatewayConfig.findFirst({
      where: {
        companyId: id
      }
    });

    if (!gatewayConfig) {
      return {
        stripePublishableKey: null,
        stripeSecretKey: null,
        stripeWebhookSecret: null
      };
    }

    return {
      stripePublishableKey: decrypt(gatewayConfig.stripePublishableKey),
      stripeSecretKey: decrypt(gatewayConfig.stripeSecretKey),
      stripeWebhookSecret: decrypt(gatewayConfig.stripeWebhookSecret)
    };
  }

  public async createStripeGatewayConfig(
    id: Company['id'],
    data: PaymentGatewayConfigData
  ) {
    const createdConfig = await this.prisma.stripeGatewayConfig.create({
      data: {
        ...data,
        companyId: id,
        stripePublishableKey: encrypt(data.stripePublishableKey),
        stripeSecretKey: encrypt(data.stripeSecretKey),
        stripeWebhookSecret: encrypt(data.stripeWebhookSecret)
      }
    });

    // connect all company services to the stripe gateway config
    await this.paymentService.connectAllServicesToGatewayConfig(id);

    return createdConfig;
  }

  public async changeStripeGatewayConfig(
    id: Company['id'],
    data: PaymentGatewayConfigData
  ) {
    {
      const gatewayConfig = await this.prisma.stripeGatewayConfig.findFirst({
        where: {
          companyId: id
        }
      });
      if (!gatewayConfig) {
        return await this.createStripeGatewayConfig(id, data);
      }

      // do nothing if the keys stayed the same
      if (
        decrypt(gatewayConfig.stripeSecretKey) === data.stripeSecretKey &&
        decrypt(gatewayConfig.stripePublishableKey) ===
          data.stripePublishableKey &&
        decrypt(gatewayConfig.stripeWebhookSecret) === data.stripeWebhookSecret
      ) {
        return gatewayConfig;
      }

      return await this.paymentService.updateServicesToGatewayConfig(id, data);
    }
  }

  public async deleteStripeGatewayConfig(id: Company['id']) {
    const gatewayConfig = await this.prisma.stripeGatewayConfig.findFirst({
      where: {
        companyId: id
      }
    });
    if (!gatewayConfig) {
      return {
        stripePublishableKey: null,
        stripeSecretKey: null,
        stripeWebhookSecret: null
      };
    }

    // disconnect all company services from the stripe gateway config
    await this.paymentService.disconnectAllServicesFromGatewayConfig(id);

    await this.prisma.stripeGatewayConfig.delete({
      where: {
        id: gatewayConfig.id
      }
    });

    return {
      stripePublishableKey: null,
      stripeSecretKey: null,
      stripeWebhookSecret: null
    };
  }
}
