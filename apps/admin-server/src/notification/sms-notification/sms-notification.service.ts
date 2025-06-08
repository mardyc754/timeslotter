import { DynamicDbService } from '@/dynamic-db/dynamic-db.service';
import { Injectable } from '@nestjs/common';
import { Company } from '@prisma/admin-client';
import { NotificationEvent, SmsNotification } from '@timeslotter/skeleton-db';

import { SmsNotificationUpsertData } from '@/schemas/company';

@Injectable()
export class SmsNotificationService {
  constructor(private skeletonPrisma: DynamicDbService) {}

  public async getSmsNotificationConfig(
    companyId: Company['id'],
    notificationEventId: NotificationEvent['id']
  ) {
    const prisma = await this.skeletonPrisma.getClient(1);

    return await prisma.smsNotification.findFirst({
      where: { companyId, notificationEventId }
    });
  }

  public async createOrUpdateSmsNotificationConfig(
    companyId: Company['id'],
    notificationEventId: NotificationEvent['id'],
    data: SmsNotificationUpsertData
  ) {
    const prisma = await this.skeletonPrisma.getClient(1);

    return await prisma.smsNotification.upsert({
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
    const prisma = await this.skeletonPrisma.getClient(1);

    return await prisma.smsNotification.findFirst({
      where: { id }
    });
  }
}
