import { PrismaModule } from '@/prisma/prisma.module';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AdminModule } from './admin/admin.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ExternalApiModule } from './external-api/external-api.module';
import { SkeletonModule } from './reservation-app/skeleton.module';
import { TenancyModule } from './tenancy/tenancy.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    PrismaModule,
    TenancyModule,
    SkeletonModule,
    AdminModule,
    ExternalApiModule
  ],
  controllers: [AppController],
  providers: [AppService]
})
export class AppModule {}
