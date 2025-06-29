import { Injectable } from '@nestjs/common';
import { Company, NotificationEvent } from '@timeslotter/skeleton-db';

import { EmailNotificationUpsertData } from '@/schemas/company';

import { ApiService } from '../api/api.service';

@Injectable()
export class EmailNotificationService {
  constructor(private readonly apiService: ApiService) {}

  public async getEmailNotificationConfig(
    companyId: Company['id'],
    notificationEventId: NotificationEvent['id'],
    headers?: Record<string, string>
  ) {
    const { data } = await this.apiService.get(
      `email-notification-config/${companyId}/${notificationEventId}`,
      undefined,
      headers
    );

    return data;
  }

  public async createOrUpdateEmailNotificationConfig(
    companyId: Company['id'],
    notificationEventId: NotificationEvent['id'],
    data: EmailNotificationUpsertData,
    headers?: Record<string, string>
  ) {
    const { data: newEmailNotificationConfig } = await this.apiService.put(
      `email-notification-config/${companyId}/${notificationEventId}`,
      data,
      headers
    );

    return newEmailNotificationConfig;
  }
}
