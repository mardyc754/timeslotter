import { CompanyModule } from '@/company/company.module';
import { TenantModule } from '@/tenant/tenant.module';
import { Module } from '@nestjs/common';

import { VisitPartController } from './visit-part.controller';
import { VisitPartService } from './visit-part.service';

@Module({
  imports: [CompanyModule, TenantModule],
  providers: [VisitPartService],
  controllers: [VisitPartController]
})
export class VisitPartModule {}
