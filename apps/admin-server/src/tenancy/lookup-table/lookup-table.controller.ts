import { Controller, Get, Headers } from '@nestjs/common';

import { LookupTableService } from './lookup-table.service';

@Controller('admin/lookup-tables')
export class LookupTableController {
  constructor(private lookupTableService: LookupTableService) {}

  @Get('notification-events')
  async getAllNotificationEvents(@Headers() headers: Record<string, string>) {
    return await this.lookupTableService.getAllNotificationEvents(headers);
  }
}
