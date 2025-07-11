import { CompanyModule } from '@/company/company.module';
import { PaymentModule } from '@/payment/payment.module';
import { TenantModule } from '@/tenant/tenant.module';
import { Module } from '@nestjs/common';

import { ServiceController } from './service.controller';
import { ServiceService } from './service.service';

@Module({
  imports: [PaymentModule, CompanyModule, TenantModule],
  providers: [ServiceService],
  controllers: [ServiceController]
})
export class ServiceModule {}
