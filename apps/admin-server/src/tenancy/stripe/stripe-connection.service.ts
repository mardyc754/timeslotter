import { ReservationAppApiService } from '@/external-api/reservation-app-api/reservation-app-api.service';
import { PrismaService } from '@/prisma/prisma.service';
import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { encrypt } from '@timeslotter/cryptography';
import { Company } from '@timeslotter/db-admin';
import { PaymentGatewayConfigData } from '@timeslotter/validation-schemas/forms/payment';

@Injectable()
export class StripeConnectionService {
  private logger = new Logger(StripeConnectionService.name);

  constructor(
    private prisma: PrismaService,
    private readonly apiService: ReservationAppApiService
  ) {}

  async connectAllServicesToGatewayConfig(headers?: Record<string, string>) {
    const { data: services } = await this.apiService.put(
      `stripe-connection/connect`,
      undefined,
      headers
    );
    return services;
  }

  async disconnectAllServicesFromGatewayConfig(
    headers?: Record<string, string>
  ) {
    const { data: services } = await this.apiService.put(
      `stripe-connection/disconnect`,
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
            `stripe-connection`,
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
