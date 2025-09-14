import { ReservationAppApiModule } from '@/external-api/reservation-app-api/reservation-app-api.module';
import { Module } from '@nestjs/common';

import { ServiceController } from './service.controller';
import { ServiceService } from './service.service';

@Module({
  imports: [ReservationAppApiModule],
  providers: [ServiceService],
  controllers: [ServiceController]
})
export class ServiceModule {}
