import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { CompanyModule } from './company/company.module';
import { DynamicDbModule } from './dynamic-db/dynamic-db.module';
import { EmailNotificationModule } from './email-notification/email-notification.module';
import { ManagerModule } from './manager/manager.module';
import { NotificationEventModule } from './notification-event/notification-event.module';
import { PaymentModule } from './payment/payment.module';
import { ServiceModule } from './service/service.module';
import { SmsNotificationModule } from './sms-notification/sms-notification.module';
import { UserModule } from './user/user.module';
import { VisitPartModule } from './visit-part/visit-part.module';

@Module({
  imports: [
    PrismaModule,
    ServiceModule,
    CompanyModule,
    UserModule,
    AuthModule,
    ManagerModule,
    VisitPartModule,
    EmailNotificationModule,
    NotificationEventModule,
    SmsNotificationModule,
    PaymentModule,
    DynamicDbModule
  ],
  controllers: [AppController],
  providers: [AppService]
})
export class AppModule {}
