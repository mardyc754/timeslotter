import { ReservationAppApiModule } from '@/external-api/reservation-app-api/reservation-app-api.module';
import { Module } from '@nestjs/common';

import { EmailNotificationController } from './email-notification.controller';
import { EmailNotificationService } from './email-notification.service';

@Module({
  imports: [ReservationAppApiModule],
  providers: [EmailNotificationService],
  controllers: [EmailNotificationController]
})
export class EmailNotificationModule {}
