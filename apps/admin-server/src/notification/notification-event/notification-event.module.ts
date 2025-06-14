import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';

import { NotificationEventController } from './notification-event.controller';
import { NotificationEventService } from './notification-event.service';

@Module({
  imports: [HttpModule],
  providers: [NotificationEventService],
  exports: [NotificationEventService],
  controllers: [NotificationEventController]
})
export class NotificationEventModule {}
