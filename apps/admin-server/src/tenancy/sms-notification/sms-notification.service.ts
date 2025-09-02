import { ReservationAppApiService } from '@/external-api/reservation-app-api/reservation-app-api.service';
import { Injectable } from '@nestjs/common';
import {
  NotificationEvent,
  SmsNotification
} from '@timeslotter/db-reservation-app';
import type { SmsNotificationData } from '@timeslotter/validation-schemas/forms/sms';

@Injectable()
export class SmsNotificationService {
  constructor(private readonly apiService: ReservationAppApiService) {}

  public async getSmsNotificationConfig(
    notificationEventId: NotificationEvent['id'],
    headers?: Record<string, string>
  ) {
    const { data } = await this.apiService.get(
      `sms-notification-config/${notificationEventId}`,
      undefined,
      headers
    );
    return data;
  }

  public async createOrUpdateSmsNotificationConfig(
    notificationEventId: NotificationEvent['id'],
    data: SmsNotificationData,
    headers?: Record<string, string>
  ) {
    const { data: newSmsNotificationConfig } = await this.apiService.put(
      `sms-notification-config/${notificationEventId}`,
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
