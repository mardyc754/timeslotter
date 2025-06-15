import { CompanyModule } from '@/company/company.module';
import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { ReservationController } from './reservation.controller';
import { ReservationService } from './reservation.service';

@Module({
  imports: [PrismaModule, CompanyModule],
  providers: [ReservationService],
  controllers: [ReservationController]
})
export class ReservationModule {}
