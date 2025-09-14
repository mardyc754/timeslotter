import { ReservationAppApiModule } from '@/external-api/reservation-app-api/reservation-app-api.module';
import { PrismaModule } from '@/prisma/prisma.module';
import { Module } from '@nestjs/common';

import { StripeConnectionService } from './stripe-connection.service';

@Module({
  imports: [PrismaModule, ReservationAppApiModule],
  providers: [StripeConnectionService],
  exports: [StripeConnectionService]
})
export class StripeModule {}
