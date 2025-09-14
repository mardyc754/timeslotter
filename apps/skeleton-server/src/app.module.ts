import { CacheModule } from '@nestjs/cache-manager';
import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod
} from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { JwtModule } from '@nestjs/jwt';

import { AdminModule } from './admin/admin.module';
import { SkeletonController } from './app.controller';
import { SkeletonService } from './app.service';
import { SkeletonCacheModule } from './common/cache/cache.module';
import { ExternalApiModule } from './external-api/external-api.module';
import { MainPrismaModule } from './prisma/main-prisma.module';
import { CheckIfUserExistsMiddleware } from './reservation-app/middlewares/CheckIfUserExists.middleware';
import { ReservationAppModule } from './reservation-app/reservation-app.module';
import { TenancyModule } from './tenancy/tenancy.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    CacheModule.register({
      ttl: 60000, // 60 seconds cache time
      isGlobal: true // Make cache available globally
    }),
    JwtModule,
    EventEmitterModule.forRoot(),
    AdminModule,
    SkeletonCacheModule,
    ReservationAppModule,
    TenancyModule,
    ExternalApiModule,
    MainPrismaModule
  ],
  controllers: [SkeletonController],
  providers: [SkeletonService]
})
export class SkeletonModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(CheckIfUserExistsMiddleware)
      .forRoutes({ path: 'clients', method: RequestMethod.POST });
    // .apply(AdminDatabaseMiddleware)
    // .forRoutes({
    //   path: 'admin/*',
    //   method: RequestMethod.ALL
    // });
  }
}
