import { Injectable } from '@nestjs/common';
import { NotificationEvent } from '@timeslotter/skeleton-db';
import type { EmailNotificationEventData } from '@timeslotter/validation-schemas/forms/email';

import { ApiService } from '../api/api.service';

@Injectable()
export class EmailNotificationService {
  constructor(private readonly apiService: ApiService) {}

  public async getEmailNotificationConfig(
    notificationEventId: NotificationEvent['id'],
    headers?: Record<string, string>
  ) {
    const { data } = await this.apiService.get(
      `email-notification-config/${notificationEventId}`,
      undefined,
      headers
    );

    return data;
  }

  public async createOrUpdateEmailNotificationConfig(
    notificationEventId: NotificationEvent['id'],
    data: EmailNotificationEventData,
    headers?: Record<string, string>
  ) {
    const { data: newEmailNotificationConfig } = await this.apiService.put(
      `email-notification-config/${notificationEventId}`,
      data,
      headers
    );

    return newEmailNotificationConfig;
  }
}
