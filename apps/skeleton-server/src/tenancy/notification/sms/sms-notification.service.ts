import { AdminApiService } from '@/external-api/admin-api/admin-api.service';
import { NotificationEvent } from '@/tenancy/notification/events/notification.event';
import { SmsNotificationData } from '@/tenancy/notification/sms/notifiers/types';
import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class SmsNotificationService {
  private readonly logger = new Logger(SmsNotificationService.name);

  constructor(private readonly adminApiService: AdminApiService) {}

  async getSmsNotificationByTenantIdAndNotificationEventName(
    tenantId: string,
    notificationEventName: NotificationEvent['name']
  ) {
    const { data: emailNotification } =
      await this.adminApiService.get<SmsNotificationData | null>(
        `sms-notifications/${tenantId}`,
        { notificationEventName }
      );

    return emailNotification;
  }
}
