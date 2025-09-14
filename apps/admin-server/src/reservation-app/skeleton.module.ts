import { PrismaModule } from '@/prisma/prisma.module';
import { Module } from '@nestjs/common';

import { SkeletonBookingRulesService } from './skeleton-booking-rules.service';
import { SkeletonCompanyService } from './skeleton-company.service';
import { SkeletonEmailNotificationService } from './skeleton-email-notification.service';
import { SkeletonSmsNotificationService } from './skeleton-sms-notification.service';
import { SkeletonController } from './skeleton.controller';
import { SkeletonStripeService } from './stripe.service';

@Module({
  imports: [PrismaModule],
  controllers: [SkeletonController],
  providers: [
    SkeletonEmailNotificationService,
    SkeletonSmsNotificationService,
    SkeletonCompanyService,
    SkeletonStripeService,
    SkeletonBookingRulesService
  ]
})
export class SkeletonModule {}
