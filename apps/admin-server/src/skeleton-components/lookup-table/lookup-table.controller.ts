import { Controller, Get, Headers } from '@nestjs/common';

import { LookupTableService } from './lookup-table.service';

@Controller('lookup-tables')
export class LookupTableController {
  constructor(private notificationEventService: LookupTableService) {}

  @Get('notification-events')
  async getAllNotificationEvents(@Headers() headers: Record<string, string>) {
    return await this.notificationEventService.getAllNotificationEvents(
      headers
    );
  }
}
