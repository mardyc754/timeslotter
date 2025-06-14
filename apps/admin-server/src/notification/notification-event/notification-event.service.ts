import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { catchError, firstValueFrom } from 'rxjs';

@Injectable()
export class NotificationEventService {
  constructor(private readonly httpService: HttpService) {}

  public async getAllNotificationEvents() {
    const { data } = await firstValueFrom(
      this.httpService
        .get(`${process.env.SKELETON_BACKEND_URL}/notification-events`)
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
