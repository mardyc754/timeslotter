import { ADMIN_PRISMA_CLIENT } from '@/tenant/tenant.module';
import { Inject, Injectable } from '@nestjs/common';
import { NotificationEvent, PrismaClient } from '@prisma/client';

import { EmailNotificationUpsertData } from '@/schemas/company';

@Injectable()
export class EmailNotificationConfigService {
  constructor(
    @Inject(ADMIN_PRISMA_CLIENT) private readonly prisma: PrismaClient
  ) {}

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
