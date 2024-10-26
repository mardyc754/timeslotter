/*
https://docs.nestjs.com/modules
*/
import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { EmployeeController } from './employee.controller';
import { EmployeeService } from './employee.service';

@Module({
  imports: [PrismaModule],
  controllers: [EmployeeController],
  providers: [EmployeeService],
  exports: [EmployeeService]
})
export class EmployeeModule {}
