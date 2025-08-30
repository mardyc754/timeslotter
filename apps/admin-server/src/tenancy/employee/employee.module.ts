import { ReservationAppApiModule } from '@/external-api/reservation-app-api/reservation-app-api.module';
import { PrismaModule } from '@/prisma/prisma.module';
import { Module } from '@nestjs/common';

import { EmployeeController } from './employee.controller';
import { EmployeeService } from './employee.service';

@Module({
  imports: [PrismaModule, ReservationAppApiModule],
  controllers: [EmployeeController],
  providers: [EmployeeService],
  exports: [EmployeeService]
})
export class EmployeeModule {}
