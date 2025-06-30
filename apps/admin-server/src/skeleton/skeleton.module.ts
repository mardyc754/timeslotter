import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { SkeletonCompanyService } from './skeleton-company.service';
import { SkeletonController } from './skeleton.controller';
import { SkeletonStripeService } from './stripe.service';

@Module({
  imports: [PrismaModule],
  controllers: [SkeletonController],
  providers: [SkeletonCompanyService, SkeletonStripeService]
})
export class SkeletonModule {}
