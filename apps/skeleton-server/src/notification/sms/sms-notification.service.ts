import { Injectable } from '@nestjs/common';
import { Company, NotificationEvent, SmsNotification } from '@prisma/client';

import { PrismaService } from '@/common/prisma.service';

import { SmsNotificationUpsertData } from '@/schemas/company';

@Injectable()
export class SmsNotificationService {
  constructor(private prisma: PrismaService) {}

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
