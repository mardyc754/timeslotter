import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { catchError, firstValueFrom } from 'rxjs';

import { SKELETON_BACKEND_BASE_URL } from '@/common/constants';

@Injectable()
export class NotificationEventService {
  constructor(private readonly httpService: HttpService) {}

  public async getAllNotificationEvents() {
    const { data } = await firstValueFrom(
      this.httpService
        .get(`${SKELETON_BACKEND_BASE_URL}/notification-events`)
        .pipe(
          catchError((error) => {
            console.error(
              `Error fetching notification events: ${error.message}`
            );
            throw new Error('Failed to fetch notification events');
          })
        )
    );

    return data;
  }
}
