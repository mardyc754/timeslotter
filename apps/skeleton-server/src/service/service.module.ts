import { CompanyModule } from '@/company/company.module';
import { DatabaseInfoInterceptor } from '@/database-info/database-info.interceptor';
import { DatabaseInfoModule } from '@/database-info/database-info.module';
import { PaymentModule } from '@/payment/payment.module';
import { TenantModule } from '@/tenant/tenant.module';
import { Module } from '@nestjs/common';

import { ServiceController } from './service.controller';
import { ServiceService } from './service.service';

@Module({
  imports: [PaymentModule, DatabaseInfoModule, CompanyModule, TenantModule],
  providers: [ServiceService, DatabaseInfoInterceptor],
  controllers: [ServiceController]
})
export class ServiceModule {}
