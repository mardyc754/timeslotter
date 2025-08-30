import { PrismaModule } from '@/prisma/prisma.module';
import { LookupTableModule } from '@/tenancy/lookup-table/lookup-table.module';
import { Module } from '@nestjs/common';

import { ManagerModule } from '../manager/manager.module';
import { NotificationModule } from '../notification/notification.module';
import { CompanyController } from './company.controller';
import { CompanyService } from './company.service';
import { ReservationAppDatabaseModule } from './reservation-app-database/reservation-app-database.module';

@Module({
  imports: [
    PrismaModule,
    ReservationAppDatabaseModule,
    LookupTableModule,
    ManagerModule,
    NotificationModule
  ],
  providers: [CompanyService],
  controllers: [CompanyController]
})
export class CompanyModule {}
