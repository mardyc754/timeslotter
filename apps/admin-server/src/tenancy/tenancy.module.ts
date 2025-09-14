import { ReservationAppApiModule } from '@/external-api/reservation-app-api/reservation-app-api.module';
import { Module } from '@nestjs/common';

import { EmployeeModule } from './employee/employee.module';
import { FrequencyModule } from './frequency/frequency.module';
import { ServiceExtraRequirementsModule } from './service-extra-requirements/service-extra-requirements.module';
import { ServiceModule } from './service/service.module';
import { StripeModule } from './stripe/stripe.module';
import { VisitPartModule } from './visit-part/visit-part.module';

@Module({
  imports: [
    StripeModule,
    ServiceModule,
    EmployeeModule,
    VisitPartModule,
    ReservationAppApiModule,
    ServiceExtraRequirementsModule,
    FrequencyModule
  ]
})
export class TenancyModule {}
