import { AdminApiModule } from '@/admin-api/admin-api.module';
import { Module } from '@nestjs/common';

import { SkeletonCacheModule } from '@/common/cache/cache.module';
import { PrismaModule } from '@/common/prisma.module';

import { BookingRulesModule } from './booking-rules/booking-rules.module';
import { CompanyController } from './company.controller';
import { CompanyService } from './company.service';

@Module({
  imports: [
    PrismaModule,
    AdminApiModule,
    SkeletonCacheModule,
    BookingRulesModule
  ],
  providers: [CompanyService],
  exports: [CompanyService, BookingRulesModule],
  controllers: [CompanyController]
})
export class CompanyModule {}
