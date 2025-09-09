import { PrismaModule } from '@/prisma/prisma.module';
import { ReservationAppDatabaseModule } from '@/tenancy/reservation-app-database/reservation-app-database.module';
import { Module } from '@nestjs/common';

import { ManagerModule } from '../manager/manager.module';
import { NotificationModule } from '../notification/notification.module';
import { CompanyController } from './company.controller';
import { CompanyService } from './company.service';
import { DatabaseConfigModule } from './database/database-config.module';

@Module({
  imports: [
    PrismaModule,
    ReservationAppDatabaseModule,
    ManagerModule,
    NotificationModule,
    DatabaseConfigModule
  ],
  providers: [CompanyService],
  controllers: [CompanyController]
})
export class CompanyModule {}
