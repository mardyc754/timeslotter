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

import { PrismaModule } from '@/common/prisma.module';
import { PrismaService } from '@/common/prisma.service';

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
    PrismaModule,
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
    AdminApiModule,
    TenantModule
  ],
  controllers: [SkeletonController],
  providers: [
    // {
    //   provide: APP_INTERCEPTOR,
    //   useClass: DatabaseInfoInterceptor,
    //   scope: Scope.REQUEST
    // },
    SkeletonService,
    PrismaService
  ]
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
