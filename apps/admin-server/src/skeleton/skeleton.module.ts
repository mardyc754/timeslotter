import { Module } from '@nestjs/common';

import { EmailNotificationModule } from './email-notification/email-notification.module';
import { EmployeeModule } from './employee/employee.module';
import { NotificationEventModule } from './notification-event/notification-event.module';
import { ServiceModule } from './service/service.module';
import { SmsNotificationModule } from './sms-notification/sms-notification.module';
import { StripeModule } from './stripe/stripe.module';
import { VisitPartModule } from './visit-part/visit-part.module';
import { ApiModule } from './api/api.module';

@Module({
  imports: [
    EmailNotificationModule,
    NotificationEventModule,
    SmsNotificationModule,
    StripeModule,
    ServiceModule,
    EmployeeModule,
    VisitPartModule,
    ApiModule
  ]
})
export class SkeletonModule {}
