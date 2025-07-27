import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { Company } from '@prisma/admin-client';
import { encrypt } from '@timeslotter/cryptography';
import { PaymentGatewayConfigData } from '@timeslotter/validation-schemas/forms/payment';

import { PrismaService } from '@/common/prisma.service';

import { ApiService } from '../api/api.service';

@Injectable()
export class StripeServiceConnectionService {
  private logger = new Logger(StripeServiceConnectionService.name);

  constructor(
    private prisma: PrismaService,
    private readonly apiService: ApiService
  ) {}

  async connectAllServicesToGatewayConfig(headers?: Record<string, string>) {
    const { data: services } = await this.apiService.put(
      `stripe-service-connection/connect`,
      undefined,
      headers
    );
    return services;
  }

  async disconnectAllServicesFromGatewayConfig(
    headers?: Record<string, string>
  ) {
    const { data: services } = await this.apiService.put(
      `stripe-service-connection/disconnect`,
      undefined,
      headers
    );
    return services;
  }

  async updateServicesToGatewayConfig(
    companyId: Company['id'],
    data: PaymentGatewayConfigData,
    headers?: Record<string, string>
  ) {
    const updatedConfig = await this.prisma.$transaction(
      async (tx) => {
        await this.apiService
          .put(
            `stripe-service-connection`,
            {
              data: {
                stripeSecretKey: data.stripeSecretKey
              }
            },
            headers
          )
          .catch((error) => {
            this.logger.error(
              `Error updating Stripe product for company ${companyId}: ${error.message}`
            );
            throw new BadRequestException(
              `Failed to update Stripe product for company ${companyId}`
            );
          });

        return await tx.stripeGatewayConfig.update({
          where: { companyId },
          data: {
            ...data,
            companyId,
            stripePublishableKey: encrypt(data.stripePublishableKey),
            stripeSecretKey: encrypt(data.stripeSecretKey),
            stripeWebhookSecret: encrypt(data.stripeWebhookSecret)
          }
        });
      },
      { timeout: 100000 }
    );

    return updatedConfig;
  }
}
