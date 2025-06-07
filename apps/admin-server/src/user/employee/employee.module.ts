/*
https://docs.nestjs.com/modules
*/
import { DynamicDbModule } from '@/dynamic-db/dynamic-db.module';
import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { EmployeeController } from './employee.controller';
import { EmployeeService } from './employee.service';

@Module({
  imports: [PrismaModule, DynamicDbModule],
  controllers: [EmployeeController],
  providers: [EmployeeService],
  exports: [EmployeeService]
})
export class EmployeeModule {}
