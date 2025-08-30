import { AdminApiService } from '@/external-api/admin-api/admin-api.service';
import { Injectable, Logger } from '@nestjs/common';
import { decrypt } from '@timeslotter/cryptography';
import stripeModule from 'stripe';

@Injectable()
export class StripeService {
  private logger = new Logger(StripeService.name);

  constructor(private readonly adminApiService: AdminApiService) {}

  // stripe config may come from admin app
  // or different service
  async getStripe(tenantId: string, headers?: Record<string, string>) {
    const { data: stripeGatewayConfig } = await this.adminApiService.get<{
      stripeSecretKey: string | null;
    }>(`stripe-gateway-config?tenantId=${tenantId}`, undefined, {
      ...headers,
      'x-tenant-id': tenantId
    });

    if (!stripeGatewayConfig.stripeSecretKey) {
      this.logger.warn(`No Stripe secret key found for company ${tenantId}.`);
      return null;
    }

    return new stripeModule(decrypt(stripeGatewayConfig.stripeSecretKey));
  }
}
