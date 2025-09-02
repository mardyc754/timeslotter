import { PRISMA_CLIENT } from '@/tenancy/prisma/prisma.module';
import { Inject, Injectable } from '@nestjs/common';
import {
  NotificationEvent,
  PrismaClient,
  SmsNotification
} from '@timeslotter/db-reservation-app';
import { SmsNotificationData } from '@timeslotter/validation-schemas/forms/sms';

@Injectable()
export class SmsNotificationConfigService {
  constructor(@Inject(PRISMA_CLIENT) private readonly prisma: PrismaClient) {}

  public async getSmsNotificationConfig(
    notificationEventId: NotificationEvent['id']
  ) {
    return await this.prisma.smsNotification.findFirst({
      where: { notificationEventId }
    });
  }

  public async createOrUpdateSmsNotificationConfig(
    notificationEventId: NotificationEvent['id'],
    data: SmsNotificationData
  ) {
    return await this.prisma.smsNotification.upsert({
      where: {
        notificationEventId
      },
      create: {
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
