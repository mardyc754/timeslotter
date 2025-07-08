import { CompanyModule } from '@/company/company.module';
import { TenantModule } from '@/tenant/tenant.module';
import { Module } from '@nestjs/common';

import { VisitController } from './visit.controller';
import { VisitService } from './visit.service';

@Module({
  imports: [CompanyModule, TenantModule],
  providers: [VisitService],
  controllers: [VisitController]
})
export class VisitModule {}
