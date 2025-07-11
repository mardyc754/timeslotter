import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { CompanyModule } from './company/company.module';
import { DatabaseModule } from './database/database.module';
import { ManagerModule } from './manager/manager.module';
import { NotificationModule } from './notification/notification.module';
import { PaymentModule } from './payment/payment.module';
import { SkeletonComponentsModule } from './skeleton-components/skeleton-components.module';
import { SkeletonModule } from './skeleton/skeleton.module';

@Module({
  imports: [
    PrismaModule,
    CompanyModule,
    AuthModule,
    ManagerModule,
    PaymentModule,
    NotificationModule,
    SkeletonComponentsModule,
    SkeletonModule,
    DatabaseModule
  ],
  controllers: [AppController],
  providers: [AppService]
})
export class AppModule {}
