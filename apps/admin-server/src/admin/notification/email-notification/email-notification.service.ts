import { PrismaService } from '@/prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import { Company, NotificationEvent } from '@timeslotter/db-admin';
import type { EmailNotificationEventData } from '@timeslotter/validation-schemas/forms/email';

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
    data: EmailNotificationEventData
  ) {
    return await this.prisma.emailNotification.upsert({
      where: {
        notificationEventId
      },
      create: {
        ...data,
        companyId
      },
      update: { ...data }
    });
  }
}
