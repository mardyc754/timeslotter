import { AdminApiModule } from '@/admin-api/admin-api.module';
import { CompanyModule } from '@/company/company.module';
import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { PaymentController } from './payment.controller';
import { PaymentService } from './payment.service';
import { StripeService } from './stripe.service';

@Module({
  imports: [PrismaModule, CompanyModule, AdminApiModule],
  exports: [StripeService],
  providers: [PaymentService, StripeService],
  controllers: [PaymentController]
})
export class PaymentModule {}
