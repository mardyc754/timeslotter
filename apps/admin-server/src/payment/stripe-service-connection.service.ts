import { HttpService } from '@nestjs/axios';
import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { Company } from '@prisma/admin-client';
import { encrypt } from '@timeslotter/cryptography';
import { catchError, firstValueFrom } from 'rxjs';

import { SKELETON_BACKEND_BASE_URL } from '@/common/constants';
import { PrismaService } from '@/common/prisma.service';

import { PaymentGatewayConfigData } from '@/schemas/company';

@Injectable()
export class StripeServiceConnectionService {
  private logger = new Logger(StripeServiceConnectionService.name);

  constructor(
    private prisma: PrismaService,
    private readonly httpService: HttpService
  ) {}

  async connectAllServicesToGatewayConfig(companyId: Company['id']) {
    const { data: services } = await firstValueFrom(
      this.httpService
        .put(
          `${SKELETON_BACKEND_BASE_URL}/stripe-service-connection/${companyId}/connect`
        )
        .pipe(
          catchError((error) => {
            this.logger.error(
              `Error connecting Stripe products for company ${companyId}: ${error.message}`
            );
            throw new BadRequestException(
              `Failed to connect Stripe products for company ${companyId}`
            );
          })
        )
    );
    return services;
  }

  async disconnectAllServicesFromGatewayConfig(companyId: Company['id']) {
    const { data: services } = await firstValueFrom(
      this.httpService
        .put(
          `${SKELETON_BACKEND_BASE_URL}/stripe-service-connection/${companyId}/disconnect`
        )
        .pipe(
          catchError((error) => {
            this.logger.error(
              `Error disconnecting Stripe products for company ${companyId}: ${error.message}`
            );
            throw new BadRequestException(
              `Failed to disconnect Stripe products for company ${companyId}`
            );
          })
        )
    );
    return services;
  }

  async updateServicesToGatewayConfig(
    companyId: Company['id'],
    data: PaymentGatewayConfigData
  ) {
    const updatedConfig = await this.prisma.$transaction(
      async (tx) => {
        await firstValueFrom(
          this.httpService.put(
            `${SKELETON_BACKEND_BASE_URL}/stripe-service-connection/${companyId}`,
            {
              data: {
                stripeSecretKey: data.stripeSecretKey
              }
            }
          )
        ).catch((error) => {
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
