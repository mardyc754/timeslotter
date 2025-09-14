import { PrismaModule } from '@/prisma/prisma.module';
import { Module } from '@nestjs/common';

import { NotificationEventController } from './notification-event.controller';
import { NotificationEventService } from './notification-event.service';

@Module({
  imports: [PrismaModule],
  providers: [NotificationEventService],
  exports: [NotificationEventService],
  controllers: [NotificationEventController]
})
export class NotificationEventModule {}
