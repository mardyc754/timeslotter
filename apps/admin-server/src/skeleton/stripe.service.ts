import { Injectable } from '@nestjs/common';
import { Company } from '@prisma/admin-client';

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
      stripePublishableKey: gatewayConfig.stripePublishableKey,
      stripeSecretKey: gatewayConfig.stripeSecretKey,
      stripeWebhookSecret: gatewayConfig.stripeWebhookSecret
    };
  }
}
