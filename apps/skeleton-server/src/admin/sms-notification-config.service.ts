import { Injectable } from '@nestjs/common';
import { NotificationEvent, SmsNotification } from '@prisma/client';

import { PrismaService } from '@/common/prisma.service';

import { Company } from '@/schemas/company';
import { SmsNotificationUpsertData } from '@/schemas/company';

@Injectable()
export class SmsNotificationConfigService {
  constructor(private prisma: PrismaService) {}

  public async getSmsNotificationConfig(
    companyId: Company['id'],
    notificationEventId: NotificationEvent['id']
  ) {
    return await this.prisma.smsNotification.findFirst({
      where: { notificationEventId }
    });
  }

  public async createOrUpdateSmsNotificationConfig(
    companyId: Company['id'],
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
