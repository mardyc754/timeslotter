import { Module } from '@nestjs/common';

import { ApiModule } from '../api/api.module';
import { SmsNotificationController } from './sms-notification.controller';
import { SmsNotificationService } from './sms-notification.service';

@Module({
  imports: [ApiModule],
  providers: [SmsNotificationService],
  exports: [SmsNotificationService],
  controllers: [SmsNotificationController]
})
export class SmsNotificationModule {}
