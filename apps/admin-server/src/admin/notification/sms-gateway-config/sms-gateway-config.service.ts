import { PrismaService } from '@/prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import { decrypt, encrypt } from '@timeslotter/cryptography';
import { Company } from '@timeslotter/db-admin';
import { type SmsGatewayData } from '@timeslotter/validation-schemas/forms/sms';

@Injectable()
export class SmsGatewayConfigService {
  constructor(private prisma: PrismaService) {}

  public async createOrUpdateSmsGatewayConfig(
    id: Company['id'],
    data: SmsGatewayData
  ) {
    return await this.prisma.smsGatewayConfig.upsert({
      where: { companyId: id },
      create: {
        companyId: id,
        ...data,
        accountSid: encrypt(data.accountSid),
        authToken: encrypt(data.authToken)
      },
      update: {
        ...data,
        accountSid: encrypt(data.accountSid),
        authToken: encrypt(data.authToken)
      }
    });
  }

  public async getSmsGatewayConfig(companyId: Company['id']) {
    const config = await this.prisma.smsGatewayConfig.findFirst({
      where: { companyId }
    });

    if (!config) {
      return null;
    }

    return {
      ...config,
      accountSid: decrypt(config.accountSid),
      authToken: decrypt(config.authToken)
    };
  }
}
