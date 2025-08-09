import { PRISMA_CLIENT } from '@/tenant/tenant.module';
import { Inject, Injectable } from '@nestjs/common';
import { NotificationEvent, PrismaClient } from '@timeslotter/skeleton-db';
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
        emailBody: '', // TODO: consider removing this field
        ...data
      },
      update: { ...data }
    });
  }
}
