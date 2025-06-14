import { Injectable } from '@nestjs/common';
import { Company, NotificationEvent } from '@prisma/client';

import { PrismaService } from '@/common/prisma.service';

import { EmailNotificationUpsertData } from '@/schemas/company';

@Injectable()
export class EmailNotificationService {
  constructor(private readonly prisma: PrismaService) {}

  public async getEmailNotificationConfig(
    companyId: Company['id'],
    notificationEventId: NotificationEvent['id']
  ) {
    return (
      (await this.prisma.emailNotification.findFirst({
        where: { companyId, notificationEventId }
      })) ?? null
    );
  }

  public async createOrUpdateEmailNotificationConfig(
    companyId: Company['id'],
    notificationEventId: NotificationEvent['id'],
    data: EmailNotificationUpsertData
  ) {
    return await this.prisma.emailNotification.upsert({
      where: {
        companyId_notificationEventId: { companyId, notificationEventId }
      },
      create: {
        companyId: companyId,
        notificationEventId: notificationEventId,
        emailBody: '', // TODO: consider removing this field
        ...data
      },
      update: { ...data }
    });
  }
}
