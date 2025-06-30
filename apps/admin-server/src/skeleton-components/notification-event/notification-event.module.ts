import { Module } from '@nestjs/common';

import { ApiModule } from '../api/api.module';
import { NotificationEventController } from './notification-event.controller';
import { NotificationEventService } from './notification-event.service';

@Module({
  imports: [ApiModule],
  providers: [NotificationEventService],
  exports: [NotificationEventService],
  controllers: [NotificationEventController]
})
export class NotificationEventModule {}
