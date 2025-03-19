import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { NotificationEventController } from './notification-event.controller';
import { NotificationEventService } from './notification-event.service';

@Module({
  imports: [PrismaModule],
  providers: [NotificationEventService],
  controllers: [NotificationEventController]
})
export class NotificationEventModule {}
