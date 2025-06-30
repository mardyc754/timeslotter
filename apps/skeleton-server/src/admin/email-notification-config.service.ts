import { Injectable } from '@nestjs/common';
import { NotificationEvent } from '@prisma/client';

import { PrismaService } from '@/common/prisma.service';

import { EmailNotificationUpsertData } from '@/schemas/company';

@Injectable()
export class EmailNotificationConfigService {
  constructor(private readonly prisma: PrismaService) {}

  public async getEmailNotificationConfig(
    notificationEventId: NotificationEvent['id']
  ) {
    return (
      (await this.prisma.emailNotification.findFirst({
        where: { notificationEventId }
      })) ?? null
    );
  }

  public async createOrUpdateEmailNotificationConfig(
    notificationEventId: NotificationEvent['id'],
    data: EmailNotificationUpsertData
  ) {
    return await this.prisma.emailNotification.upsert({
      where: {
        notificationEventId
      },
      create: {
        notificationEventId: notificationEventId,
        emailBody: '', // TODO: consider removing this field
        ...data
      },
      update: { ...data }
    });
  }
}
