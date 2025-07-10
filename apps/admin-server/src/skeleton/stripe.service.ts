import { Injectable } from '@nestjs/common';

import { PrismaService } from '@/common/prisma.service';

@Injectable()
export class SkeletonStripeService {
  constructor(private prisma: PrismaService) {}

  public async getStripeGatewayConfig(tenantId: string) {
    const gatewayConfig = await this.prisma.stripeGatewayConfig.findFirst({
      where: {
        company: {
          subdomain: tenantId
        }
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
