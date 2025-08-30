import { ReservationAppApiModule } from '@/external-api/reservation-app-api/reservation-app-api.module';
import { Module } from '@nestjs/common';

import { FrequencyController } from './frequency.controller';
import { FrequencyService } from './frequency.service';

@Module({
  imports: [ReservationAppApiModule],
  providers: [FrequencyService],
  controllers: [FrequencyController]
})
export class FrequencyModule {}
