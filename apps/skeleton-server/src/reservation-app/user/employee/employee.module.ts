/*
https://docs.nestjs.com/modules
*/
import { CompanyModule } from '@/tenancy/company/company.module';
import { PrismaModule } from '@/tenancy/prisma/prisma.module';
import { Module } from '@nestjs/common';

import { EmployeeController } from './employee.controller';
import { EmployeeService } from './employee.service';

@Module({
  imports: [PrismaModule, CompanyModule],
  controllers: [EmployeeController],
  providers: [EmployeeService],
  exports: [EmployeeService]
})
export class EmployeeModule {}
