import { HttpService } from '@nestjs/axios';
import { BadRequestException, Injectable } from '@nestjs/common';
import { Company } from '@prisma/admin-client';
import { NotificationEvent, SmsNotification } from '@timeslotter/skeleton-db';
import { catchError, firstValueFrom } from 'rxjs';

import { SKELETON_BACKEND_BASE_URL } from '@/common/constants';

import { SmsNotificationUpsertData } from '@/schemas/company';

@Injectable()
export class SmsNotificationService {
  constructor(private httpService: HttpService) {}

  public async getSmsNotificationConfig(
    companyId: Company['id'],
    notificationEventId: NotificationEvent['id']
  ) {
    const { data } = await firstValueFrom(
      this.httpService
        .get(
          `${SKELETON_BACKEND_BASE_URL}/sms-notification-config/${companyId}/${notificationEventId}`
        )
        .pipe(
          catchError((error) => {
            console.error(
              `Error fetching SMS notification config: ${error.message}`
            );
            throw new BadRequestException(
              'Failed to fetch SMS notification config'
            );
          })
        )
    );
    return data;
  }

  public async createOrUpdateSmsNotificationConfig(
    companyId: Company['id'],
    notificationEventId: NotificationEvent['id'],
    data: SmsNotificationUpsertData
  ) {
    const { data: newSmsNotificationConfig } = await firstValueFrom(
      this.httpService
        .put(
          `${SKELETON_BACKEND_BASE_URL}/sms-notification-config/${companyId}/${notificationEventId}`,
          data
        )
        .pipe(
          catchError((error) => {
            console.error(
              `Error creating or updating SMS notification config: ${error.message}`
            );
            throw new BadRequestException(
              'Failed to create or update SMS notification config'
            );
          })
        )
    );
    return newSmsNotificationConfig;
  }

  public async getSmsNotificationConfigById(id: SmsNotification['id']) {
    const { data } = await firstValueFrom(
      this.httpService
        .get(`${SKELETON_BACKEND_BASE_URL}/sms-notification-config/${id}`)
        .pipe(
          catchError((error) => {
            console.error(
              `Error fetching SMS notification config by ID: ${error.message}`
            );
            throw new BadRequestException(
              'Failed to fetch SMS notification config by ID'
            );
          })
        )
    );

    return data;
  }
}
