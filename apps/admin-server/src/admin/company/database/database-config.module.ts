import { PrismaModule } from '@/prisma/prisma.module';
import { ReservationAppDatabaseModule } from '@/tenancy/reservation-app-database/reservation-app-database.module';
import { Module } from '@nestjs/common';

import { DatabaseConfigService } from './database-config.service';

@Module({
  imports: [PrismaModule, ReservationAppDatabaseModule],
  providers: [DatabaseConfigService],
  exports: [DatabaseConfigService]
})
export class DatabaseConfigModule {}
