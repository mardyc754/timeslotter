import { ADMIN_PRISMA_CLIENT } from '@/tenant/tenant.module';
import { Inject, Injectable } from '@nestjs/common';
import {
  NotificationEvent,
  PrismaClient,
  SmsNotification
} from '@prisma/client';

import { SmsNotificationUpsertData } from '@/schemas/company';

@Injectable()
export class SmsNotificationConfigService {
  constructor(
    @Inject(ADMIN_PRISMA_CLIENT) private readonly prisma: PrismaClient
  ) {}

  public async getSmsNotificationConfig(
    notificationEventId: NotificationEvent['id']
  ) {
    return await this.prisma.smsNotification.findFirst({
      where: { notificationEventId }
    });
  }

  public async createOrUpdateSmsNotificationConfig(
    notificationEventId: NotificationEvent['id'],
    data: SmsNotificationUpsertData
  ) {
    return await this.prisma.smsNotification.upsert({
      where: {
        notificationEventId
      },
      create: {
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
