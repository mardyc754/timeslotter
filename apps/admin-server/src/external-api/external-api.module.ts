import { Module } from '@nestjs/common';

import { ReservationAppApiModule } from './reservation-app-api/reservation-app-api.module';

@Module({
  imports: [ReservationAppApiModule]
})
export class ExternalApiModule {}
