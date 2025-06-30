import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { ApiModule } from '../api/api.module';
import { EmployeeController } from './employee.controller';
import { EmployeeService } from './employee.service';

@Module({
  imports: [PrismaModule, ApiModule],
  controllers: [EmployeeController],
  providers: [EmployeeService],
  exports: [EmployeeService]
})
export class EmployeeModule {}
