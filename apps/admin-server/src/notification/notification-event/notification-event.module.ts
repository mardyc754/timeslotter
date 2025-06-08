import { DynamicDbModule } from '@/dynamic-db/dynamic-db.module';
import { Module } from '@nestjs/common';

import { NotificationEventController } from './notification-event.controller';
import { NotificationEventService } from './notification-event.service';

@Module({
  imports: [DynamicDbModule],
  providers: [NotificationEventService],
  exports: [NotificationEventService],
  controllers: [NotificationEventController]
})
export class NotificationEventModule {}
