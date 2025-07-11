import { Module } from '@nestjs/common';

import { ApiModule } from './api/api.module';
import { EmailNotificationModule } from './email-notification/email-notification.module';
import { EmployeeModule } from './employee/employee.module';
import { LookupTableModule } from './lookup-table/lookup-table.module';
import { ServiceModule } from './service/service.module';
import { SmsNotificationModule } from './sms-notification/sms-notification.module';
import { StripeModule } from './stripe/stripe.module';
import { VisitPartModule } from './visit-part/visit-part.module';

@Module({
  imports: [
    EmailNotificationModule,
    LookupTableModule,
    SmsNotificationModule,
    StripeModule,
    ServiceModule,
    EmployeeModule,
    VisitPartModule,
    ApiModule
  ]
})
export class SkeletonComponentsModule {}
