import { CompanyModule } from '@/company/company.module';
import { TenantModule } from '@/tenant/tenant.module';
import { Module } from '@nestjs/common';

import { PaymentController } from './payment.controller';
import { PaymentService } from './payment.service';

@Module({
  imports: [CompanyModule, TenantModule],
  providers: [PaymentService],
  controllers: [PaymentController]
})
export class PaymentModule {}
