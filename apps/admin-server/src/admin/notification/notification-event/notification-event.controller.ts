import { Controller, Get } from '@nestjs/common';

import { NotificationEventService } from './notification-event.service';

@Controller('admin/notification-events')
export class NotificationEventController {
  constructor(private notificationEventService: NotificationEventService) {}

  @Get()
  async getAllNotificationEvents() {
    return await this.notificationEventService.getAllNotificationEvents();
  }
}
