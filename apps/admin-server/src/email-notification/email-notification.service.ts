import { Injectable } from '@nestjs/common';
import { Company, NotificationEvent } from '@prisma/admin-client';
import { encrypt } from '@timeslotter/cryptography';

import { PrismaService } from '@/common/prisma.service';

import {
  EmailNotificationUpsertData,
  EmailServerConfigUpsert
} from '@/schemas/company';

@Injectable()
export class EmailNotificationService {
  constructor(private prisma: PrismaService) {}

  public async createOrUpdateEmailServerConfig(
    id: Company['id'],
    data: EmailServerConfigUpsert
  ) {
    return await this.prisma.emailServerConfig.upsert({
      where: { companyId: id },
      create: {
        companyId: id,
        ...data,
        authPassword: encrypt(data.authPassword)
      },
      update: { ...data, authPassword: encrypt(data.authPassword) }
    });
  }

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
