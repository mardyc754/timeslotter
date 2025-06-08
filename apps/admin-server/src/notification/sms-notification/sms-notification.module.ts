import { DynamicDbModule } from '@/dynamic-db/dynamic-db.module';
import { Module } from '@nestjs/common';

import { SmsNotificationController } from './sms-notification.controller';
import { SmsNotificationService } from './sms-notification.service';

@Module({
  imports: [DynamicDbModule],
  providers: [SmsNotificationService],
  exports: [SmsNotificationService],
  controllers: [SmsNotificationController]
})
export class SmsNotificationModule {}
