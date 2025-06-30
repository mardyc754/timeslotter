import { Injectable } from '@nestjs/common';
import { Company } from '@prisma/admin-client';
import { decrypt, encrypt } from '@timeslotter/cryptography';

import { PrismaService } from '@/common/prisma.service';

@Injectable()
export class SkeletonStripeService {
  constructor(private prisma: PrismaService) {}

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
}
