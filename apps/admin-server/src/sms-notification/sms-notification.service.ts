import { Injectable } from '@nestjs/common';
import {
  Company,
  NotificationEvent,
  SmsNotification
} from '@prisma/admin-client';
import { decrypt, encrypt } from '@timeslotter/cryptography';

import { PrismaService } from '@/common/prisma.service';

import {
  SmsGatewayConfigUpsert,
  SmsNotificationUpsertData
} from '@/schemas/company';

@Injectable()
export class SmsNotificationService {
  constructor(private prisma: PrismaService) {}

  public async createOrUpdateSmsGatewayConfig(
    id: Company['id'],
    data: SmsGatewayConfigUpsert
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

  public async getSmsNotificationConfig(
    companyId: Company['id'],
    notificationEventId: NotificationEvent['id']
  ) {
    return await this.prisma.smsNotification.findFirst({
      where: { companyId, notificationEventId }
    });
  }

  public async createOrUpdateSmsNotificationConfig(
    companyId: Company['id'],
    notificationEventId: NotificationEvent['id'],
    data: SmsNotificationUpsertData
  ) {
    return await this.prisma.smsNotification.upsert({
      where: {
        companyId_notificationEventId: { companyId, notificationEventId }
      },
      create: {
        companyId: companyId,
        notificationEventId: notificationEventId,
        ...data
      },
      update: { ...data }
    });
  }

  public async getSmsNotificationConfigById(id: SmsNotification['id']) {
    return await this.prisma.smsNotification.findFirst({
      where: { id }
    });
  }
}
