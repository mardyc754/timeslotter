import { AdminApiModule } from '@/external-api/admin-api/admin-api.module';
import { Module } from '@nestjs/common';

import { SkeletonCacheModule } from '@/common/cache/cache.module';

import { BookingRulesService } from './booking-rules.service';

@Module({
  imports: [SkeletonCacheModule, AdminApiModule],
  providers: [BookingRulesService],
  exports: [BookingRulesService]
})
export class BookingRulesModule {}
