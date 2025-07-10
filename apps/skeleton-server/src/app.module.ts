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

import { AdminApiModule } from './admin-api/admin-api.module';
import { AdminModule } from './admin/admin.module';
import { SkeletonController } from './app.controller';
import { SkeletonService } from './app.service';
import { CompanyModule } from './company/company.module';
import { DatabaseInfoModule } from './database-info/database-info.module';
import { CheckIfUserExistsMiddleware } from './middlewares/CheckIfUserExists.middleware';
import { NotificationModule } from './notification/notification.module';
import { PaymentModule } from './payment/payment.module';
import { ReservationModule } from './reservation/reservation.module';
import { ServiceModule } from './service/service.module';
import { TenantModule } from './tenant/tenant.module';
import { TenantService } from './tenant/tenant.service';
import { UserModule } from './user/user.module';
import { VisitPartModule } from './visit-part/visit-part.module';
import { VisitModule } from './visit/visit.module';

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
    TenantModule,
    VisitModule,
    VisitPartModule,
    UserModule,
    ReservationModule,
    CompanyModule,
    DatabaseInfoModule,
    ServiceModule,
    NotificationModule,
    PaymentModule,
    AdminModule,
    AdminApiModule
  ],
  controllers: [SkeletonController],
  providers: [TenantService, SkeletonService]
})
export class SkeletonModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(CheckIfUserExistsMiddleware)
      .forRoutes(
        { path: 'clients', method: RequestMethod.POST },
        { path: 'employees', method: RequestMethod.POST }
      );
    // .apply(AdminDatabaseMiddleware)
    // .forRoutes({
    //   path: 'admin/*',
    //   method: RequestMethod.ALL
    // });
  }
}
