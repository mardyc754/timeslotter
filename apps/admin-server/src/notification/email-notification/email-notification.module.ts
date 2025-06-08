import { DynamicDbModule } from '@/dynamic-db/dynamic-db.module';
import { Module } from '@nestjs/common';

import { EmailNotificationController } from './email-notification.controller';
import { EmailNotificationService } from './email-notification.service';

@Module({
  imports: [DynamicDbModule],
  controllers: [EmailNotificationController],
  providers: [EmailNotificationService],
  exports: [EmailNotificationService]
})
export class EmailNotificationModule {}
