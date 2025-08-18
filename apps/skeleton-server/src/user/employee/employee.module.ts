/*
https://docs.nestjs.com/modules
*/
import { CompanyModule } from '@/company/company.module';
import { TenantModule } from '@/tenant/tenant.module';
import { Module } from '@nestjs/common';

import { EmployeeController } from './employee.controller';
import { EmployeeService } from './employee.service';

@Module({
  imports: [TenantModule, CompanyModule],
  controllers: [EmployeeController],
  providers: [EmployeeService],
  exports: [EmployeeService]
})
export class EmployeeModule {}
