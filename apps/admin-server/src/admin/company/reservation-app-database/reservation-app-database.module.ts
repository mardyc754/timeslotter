import { PrismaModule } from '@/prisma/prisma.module';
import { LookupTableModule } from '@/tenancy/lookup-table/lookup-table.module';
import { Module } from '@nestjs/common';

import { ReservationAppDatabaseService } from './reservation-app-database.service';

@Module({
  imports: [LookupTableModule, PrismaModule],
  providers: [ReservationAppDatabaseService],
  exports: [ReservationAppDatabaseService]
})
export class ReservationAppDatabaseModule {}
