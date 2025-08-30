import { Module } from '@nestjs/common';

import { PaymentModule } from './payment/payment.module';
import { ReservationAppController } from './reservation-app.controller';
import { ReservationModule } from './reservation/reservation.module';
import { ServiceModule } from './service/service.module';
import { UserModule } from './user/user.module';
import { VisitPartModule } from './visit-part/visit-part.module';
import { VisitModule } from './visit/visit.module';

@Module({
  imports: [
    ReservationModule,
    VisitModule,
    VisitPartModule,
    PaymentModule,
    ServiceModule,
    UserModule
  ],
  exports: [UserModule],
  controllers: [ReservationAppController]
})
export class ReservationAppModule {}
