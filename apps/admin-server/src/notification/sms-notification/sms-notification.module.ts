import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';

import { SmsNotificationController } from './sms-notification.controller';
import { SmsNotificationService } from './sms-notification.service';

@Module({
  imports: [HttpModule],
  providers: [SmsNotificationService],
  exports: [SmsNotificationService],
  controllers: [SmsNotificationController]
})
export class SmsNotificationModule {}
