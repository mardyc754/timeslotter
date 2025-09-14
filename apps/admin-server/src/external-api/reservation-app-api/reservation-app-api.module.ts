import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';

import { ReservationAppApiService } from './reservation-app-api.service';

@Module({
  imports: [HttpModule],
  providers: [ReservationAppApiService],
  exports: [ReservationAppApiService]
})
export class ReservationAppApiModule {}
