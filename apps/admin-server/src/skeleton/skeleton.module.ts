import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { SkeletonBookingRulesService } from './skeleton-booking-rules.service';
import { SkeletonCompanyService } from './skeleton-company.service';
import { SkeletonController } from './skeleton.controller';
import { SkeletonStripeService } from './stripe.service';

@Module({
  imports: [PrismaModule],
  controllers: [SkeletonController],
  providers: [
    SkeletonCompanyService,
    SkeletonStripeService,
    SkeletonBookingRulesService
  ]
})
export class SkeletonModule {}
