import { Controller, Get, Headers } from '@nestjs/common';

import { NotificationEventService } from './notification-event.service';

@Controller('notification-events')
export class NotificationEventController {
  constructor(private notificationEventService: NotificationEventService) {}

  @Get('/')
  async getAllNotificationEvents(@Headers() headers: Record<string, string>) {
    return await this.notificationEventService.getAllNotificationEvents(
      headers
    );
  }
}
