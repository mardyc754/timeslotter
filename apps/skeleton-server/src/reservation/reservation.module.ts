import { CompanyModule } from '@/company/company.module';
import { TenantModule } from '@/tenant/tenant.module';
import { Module } from '@nestjs/common';

import { ReservationController } from './reservation.controller';
import { ReservationService } from './reservation.service';

@Module({
  imports: [CompanyModule, TenantModule],
  providers: [ReservationService],
  controllers: [ReservationController]
})
export class ReservationModule {}
