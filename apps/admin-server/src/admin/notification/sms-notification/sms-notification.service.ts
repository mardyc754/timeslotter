import { PrismaService } from '@/prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import { Company } from '@timeslotter/db-admin';
import { NotificationEvent, SmsNotification } from '@timeslotter/db-admin';
import type { SmsNotificationData } from '@timeslotter/validation-schemas/forms/sms';

@Injectable()
export class SmsNotificationService {
  constructor(private readonly prisma: PrismaService) {}

  public async getSmsNotificationConfig(
    companyId: Company['id'],
    notificationEventId: NotificationEvent['id']
  ) {
    return await this.prisma.smsNotification.findFirst({
      where: { notificationEventId, companyId }
    });
  }

  public async createOrUpdateSmsNotificationConfig(
    companyId: Company['id'],
    notificationEventId: NotificationEvent['id'],
    data: SmsNotificationData
  ) {
    return await this.prisma.smsNotification.upsert({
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

  public async getSmsNotificationConfigById(id: SmsNotification['id']) {
    return await this.prisma.smsNotification.findFirst({
      where: { id }
    });
  }
}
