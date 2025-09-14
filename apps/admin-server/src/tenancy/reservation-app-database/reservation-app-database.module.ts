import { ReservationAppApiModule } from '@/external-api/reservation-app-api/reservation-app-api.module';
import { PrismaModule } from '@/prisma/prisma.module';
import { Module } from '@nestjs/common';

import { ReservationAppDatabaseService } from './reservation-app-database.service';

@Module({
  imports: [PrismaModule, ReservationAppApiModule],
  providers: [ReservationAppDatabaseService],
  exports: [ReservationAppDatabaseService]
})
export class ReservationAppDatabaseModule {}
