import { DynamicDbService } from '@/dynamic-db/dynamic-db.service';
import { Injectable } from '@nestjs/common';
import { Company, NotificationEvent } from '@timeslotter/skeleton-db';

import { EmailNotificationUpsertData } from '@/schemas/company';

@Injectable()
export class EmailNotificationService {
  constructor(private skeletonPrisma: DynamicDbService) {}

  public async getEmailNotificationConfig(
    companyId: Company['id'],
    notificationEventId: NotificationEvent['id']
  ) {
    const prisma = await this.skeletonPrisma.getClient(1);

    return (
      (await prisma.emailNotification.findFirst({
        where: { companyId, notificationEventId }
      })) ?? null
    );
  }

  public async createOrUpdateEmailNotificationConfig(
    companyId: Company['id'],
    notificationEventId: NotificationEvent['id'],
    data: EmailNotificationUpsertData
  ) {
    const prisma = await this.skeletonPrisma.getClient(1);

    return await prisma.emailNotification.upsert({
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
