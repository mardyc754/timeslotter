import { StripeServiceConnectionService } from '@/skeleton-components/stripe/stripe-service-connection.service';
import { Injectable } from '@nestjs/common';
import { Company } from '@prisma/admin-client';
import { decrypt, encrypt } from '@timeslotter/cryptography';
import type { PaymentGatewayConfigData } from '@timeslotter/validation-schemas/forms/payment';

import { PrismaService } from '@/common/prisma.service';

@Injectable()
export class PaymentGatewayService {
  constructor(
    private prisma: PrismaService,
    private stripeServiceConnectionService: StripeServiceConnectionService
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
    data: PaymentGatewayConfigData,
    headers?: Record<string, string>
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
    await this.stripeServiceConnectionService.connectAllServicesToGatewayConfig(
      headers
    );

    return createdConfig;
  }

  public async changeStripeGatewayConfig(
    id: Company['id'],
    data: PaymentGatewayConfigData,
    headers?: Record<string, string>
  ) {
    {
      const gatewayConfig = await this.prisma.stripeGatewayConfig.findFirst({
        where: {
          companyId: id
        }
      });
      if (!gatewayConfig) {
        return await this.createStripeGatewayConfig(id, data, headers);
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

      return await this.stripeServiceConnectionService.updateServicesToGatewayConfig(
        id,
        data,
        headers
      );
    }
  }

  public async deleteStripeGatewayConfig(
    id: Company['id'],
    headers?: Record<string, string>
  ) {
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
    await this.stripeServiceConnectionService.disconnectAllServicesFromGatewayConfig(
      headers
    );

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
