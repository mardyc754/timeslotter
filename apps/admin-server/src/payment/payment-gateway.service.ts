import { Injectable } from '@nestjs/common';
import { Company } from '@prisma/client';
import { encrypt } from '@timeslotter/cryptography';

import { PrismaService } from '@/common/prisma.service';

import { PaymentGatewayConfigData } from '@/schemas/company';

@Injectable()
export class PaymentGatewayService {
  constructor(private prisma: PrismaService) {}

  public async changeStripeGatewayConfig(
    id: Company['id'],
    data: PaymentGatewayConfigData
  ) {
    {
      return await this.prisma.stripeGatewayConfig.upsert({
        where: { companyId: id },
        create: {
          ...data,
          companyId: id,
          stripePublishableKey: encrypt(data.stripePublishableKey),
          stripeSecretKey: encrypt(data.stripeSecretKey)
        },
        update: {
          ...data,
          companyId: id,
          stripePublishableKey: encrypt(data.stripePublishableKey),
          stripeSecretKey: encrypt(data.stripeSecretKey)
        }
      });
    }
  }
}
