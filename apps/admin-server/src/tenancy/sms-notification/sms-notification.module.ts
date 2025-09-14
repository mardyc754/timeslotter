import { ReservationAppApiModule } from '@/external-api/reservation-app-api/reservation-app-api.module';
import { Module } from '@nestjs/common';

import { SmsNotificationController } from './sms-notification.controller';
import { SmsNotificationService } from './sms-notification.service';

@Module({
  imports: [ReservationAppApiModule],
  providers: [SmsNotificationService],
  exports: [SmsNotificationService],
  controllers: [SmsNotificationController]
})
export class SmsNotificationModule {}
