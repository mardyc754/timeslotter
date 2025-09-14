import { PrismaModule } from '@/prisma/prisma.module';
import { Module } from '@nestjs/common';

import { ReservationAppBookingRulesService } from './reservation-app-booking-rules.service';
import { ReservationAppCompanyService } from './reservation-app-company.service';
import { ReservationAppEmailNotificationService } from './reservation-app-email-notification.service';
import { ReservationAppSmsNotificationService } from './reservation-app-sms-notification.service';
import { ReservationAppController } from './reservation-app.controller';
import { ReservationAppStripeService } from './stripe.service';

@Module({
  imports: [PrismaModule],
  controllers: [ReservationAppController],
  providers: [
    ReservationAppEmailNotificationService,
    ReservationAppSmsNotificationService,
    ReservationAppCompanyService,
    ReservationAppStripeService,
    ReservationAppBookingRulesService
  ]
})
export class ReservationAppModule {}
