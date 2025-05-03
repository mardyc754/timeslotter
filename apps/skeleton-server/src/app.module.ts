import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod
} from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EventEmitterModule } from '@nestjs/event-emitter';

import { PrismaModule } from '@/common/prisma.module';
import { PrismaService } from '@/common/prisma.service';

import { SkeletonController } from './app.controller';
import { SkeletonService } from './app.service';
import { CompanyModule } from './company/company.module';
import { CheckIfUserExistsMiddleware } from './middlewares/CheckIfUserExists.middleware';
import {
  // checkIsAdmin,
  checkIsClient,
  checkIsEmployee
} from './middlewares/auth.middleware';
import { NotificationModule } from './notification/notification.module';
import { PaymentModule } from './payment/payment.module';
import { ReservationModule } from './reservation/reservation.module';
import { ServiceModule } from './service/service.module';
import { UserModule } from './user/user.module';
import { VisitPartModule } from './visit-part/visit-part.module';
import { VisitModule } from './visit/visit.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    EventEmitterModule.forRoot(),
    PrismaModule,
    ServiceModule,
    VisitModule,
    VisitPartModule,
    UserModule,
    ReservationModule,
    CompanyModule,
    NotificationModule,
    PaymentModule
  ],
  controllers: [SkeletonController],
  providers: [SkeletonService, PrismaService]
})
export class SkeletonModule implements NestModule {
  // TODO: Legacy implementation - replace auth middlewares with guards
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(checkIsEmployee)
      .forRoutes(
        { path: 'reservations/:name/confirm', method: RequestMethod.ALL },
        { path: 'employees/:id/reservations', method: RequestMethod.ALL },
        { path: 'employees/:id/visits', method: RequestMethod.ALL },
        { path: 'visit-parts/:id/cancel', method: RequestMethod.ALL }
      )
      .apply(checkIsClient)
      .forRoutes({
        path: 'reservation/:name/cancel',
        method: RequestMethod.ALL
      })
      .apply(CheckIfUserExistsMiddleware)
      .forRoutes(
        { path: 'clients', method: RequestMethod.POST },
        { path: 'employees', method: RequestMethod.POST }
      );
  }
}
