import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { Company, NotificationEvent } from '@timeslotter/skeleton-db';
import { catchError, firstValueFrom } from 'rxjs';

import { SKELETON_BACKEND_BASE_URL } from '@/common/constants';

import { EmailNotificationUpsertData } from '@/schemas/company';

@Injectable()
export class EmailNotificationService {
  constructor(private readonly httpService: HttpService) {}

  public async getEmailNotificationConfig(
    companyId: Company['id'],
    notificationEventId: NotificationEvent['id']
  ) {
    const { data } = await firstValueFrom(
      this.httpService
        .get(
          `${SKELETON_BACKEND_BASE_URL}/email-notification-config/${companyId}/${notificationEventId}`
        )
        .pipe(
          catchError((error) => {
            console.error(
              `Error fetching email notification config: ${error.message}`
            );
            throw new Error('Failed to fetch email notification config');
          })
        )
    );

    return data;
  }

  public async createOrUpdateEmailNotificationConfig(
    companyId: Company['id'],
    notificationEventId: NotificationEvent['id'],
    data: EmailNotificationUpsertData
  ) {
    const { data: newEmailNotificationConfig } = await firstValueFrom(
      this.httpService
        .put(
          `${SKELETON_BACKEND_BASE_URL}/email-notification-config/${companyId}/${notificationEventId}`,
          data
        )
        .pipe(
          catchError((error) => {
            console.error(
              `Error creating or updating email notification config: ${error.message}`
            );
            throw new Error(
              'Failed to create or update email notification config'
            );
          })
        )
    );

    return newEmailNotificationConfig;
  }
}
