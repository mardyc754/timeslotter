import { PrismaService } from '@/prisma/prisma.service';
import { Injectable } from '@nestjs/common';

@Injectable()
export class ReservationAppStripeService {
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
