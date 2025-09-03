import { AdminApiService } from '@/external-api/admin-api/admin-api.service';
import { EmailNotificationData } from '@/tenancy/notification/email/notifiers/types';
import { Injectable, Logger } from '@nestjs/common';
import { type NotificationEvent } from '@timeslotter/validation-schemas/api/emailNotification';

@Injectable()
export class EmailNotificationService {
  private readonly logger = new Logger(EmailNotificationService.name);

  constructor(private readonly adminApiService: AdminApiService) {}

  async getEmailNotificationByTenantIdAndNotificationEventName(
    tenantId: string,
    notificationEventName: NotificationEvent['name']
  ) {
    const { data: emailNotification } =
      await this.adminApiService.get<EmailNotificationData | null>(
        `email-notifications/${tenantId}`,
        { notificationEventName }
      );

    return emailNotification;
  }
}
