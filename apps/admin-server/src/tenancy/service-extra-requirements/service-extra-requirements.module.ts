import { ReservationAppApiModule } from '@/external-api/reservation-app-api/reservation-app-api.module';
import { Module } from '@nestjs/common';

import { ServiceExtraRequirementsController } from './service-extra-requirements.controller';
import { ServiceExtraRequirementsService } from './service-extra-requirements.service';

@Module({
  imports: [ReservationAppApiModule],
  providers: [ServiceExtraRequirementsService],
  controllers: [ServiceExtraRequirementsController]
})
export class ServiceExtraRequirementsModule {}
