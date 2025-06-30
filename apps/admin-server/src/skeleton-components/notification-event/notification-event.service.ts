import { Injectable } from '@nestjs/common';

import { ApiService } from '../api/api.service';

@Injectable()
export class NotificationEventService {
  constructor(private readonly apiService: ApiService) {}

  public async getAllNotificationEvents(headers?: Record<string, string>) {
    const { data } = await this.apiService.get(
      `notification-events`,
      undefined,
      headers
    );

    return data;
  }
}
