import { PRISMA_CLIENT } from '@/tenancy/prisma/prisma.module';
import { Inject, Injectable } from '@nestjs/common';
import {
  NotificationEvent,
  PrismaClient
} from '@timeslotter/db-reservation-app';
import { EmailNotificationEventData } from '@timeslotter/validation-schemas/forms/email';

@Injectable()
export class EmailNotificationConfigService {
  constructor(@Inject(PRISMA_CLIENT) private readonly prisma: PrismaClient) {}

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
    data: EmailNotificationEventData
  ) {
    return await this.prisma.emailNotification.upsert({
      where: {
        notificationEventId
      },
      create: {
        ...data
      },
      update: { ...data }
    });
  }
}
