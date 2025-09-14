import { AdminApiModule } from '@/external-api/admin-api/admin-api.module';
import { Module } from '@nestjs/common';

import { ReservationAppCacheModule } from '@/common/cache/cache.module';

import { BookingRulesModule } from '../booking-rules/booking-rules.module';
import { CompanyController } from './company.controller';
import { CompanyService } from './company.service';

@Module({
  imports: [AdminApiModule, ReservationAppCacheModule, BookingRulesModule],
  providers: [CompanyService],
  controllers: [CompanyController],
  exports: [CompanyService, BookingRulesModule]
})
export class CompanyModule {}
