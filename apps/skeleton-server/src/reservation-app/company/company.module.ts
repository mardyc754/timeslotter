import { CompanyModule as TenancyCompanyModule } from '@/tenancy/company/company.module';
import { Module } from '@nestjs/common';

import { CompanyController } from './company.controller';

@Module({
  imports: [TenancyCompanyModule],
  controllers: [CompanyController]
})
export class CompanyModule {}
