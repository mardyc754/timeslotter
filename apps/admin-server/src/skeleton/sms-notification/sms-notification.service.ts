import { Injectable } from '@nestjs/common';
import { Company } from '@prisma/admin-client';
import { NotificationEvent, SmsNotification } from '@timeslotter/skeleton-db';

import { SmsNotificationUpsertData } from '@/schemas/company';

import { ApiService } from '../api/api.service';

@Injectable()
export class SmsNotificationService {
  constructor(private apiService: ApiService) {}

  public async getSmsNotificationConfig(
    companyId: Company['id'],
    notificationEventId: NotificationEvent['id'],
    headers?: Record<string, string>
  ) {
    const { data } = await this.apiService.get(
      `sms-notification-config/${companyId}/${notificationEventId}`,
      undefined,
      headers
    );
    return data;
  }

  public async createOrUpdateSmsNotificationConfig(
    companyId: Company['id'],
    notificationEventId: NotificationEvent['id'],
    data: SmsNotificationUpsertData,
    headers?: Record<string, string>
  ) {
    const { data: newSmsNotificationConfig } = await this.apiService.put(
      `sms-notification-config/${companyId}/${notificationEventId}`,
      data,
      headers
    );

    return newSmsNotificationConfig;
  }

  public async getSmsNotificationConfigById(
    id: SmsNotification['id'],
    headers?: Record<string, string>
  ) {
    const { data } = await this.apiService.get(
      `sms-notification-config/${id}`,
      undefined,
      headers
    );

    return data;
  }
}
