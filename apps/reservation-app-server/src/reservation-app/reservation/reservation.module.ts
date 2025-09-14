import { CompanyModule } from '@/tenancy/company/company.module';
import { PrismaModule } from '@/tenancy/prisma/prisma.module';
import { Module } from '@nestjs/common';

import { ReservationController } from './reservation.controller';
import { ReservationService } from './reservation.service';

@Module({
  imports: [CompanyModule, PrismaModule],
  providers: [ReservationService],
  controllers: [ReservationController]
})
export class ReservationModule {}
