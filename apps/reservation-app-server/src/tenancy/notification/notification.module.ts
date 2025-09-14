import { AdminApiModule } from '@/external-api/admin-api/admin-api.module';
import { CompanyModule } from '@/tenancy/company/company.module';
import { Module } from '@nestjs/common';

import { EmailConfigService } from './email/email-config.service';
import { EmailNotificationContentService } from './email/email-notification-content.service';
import { EmailNotificationService } from './email/email-notification.service';
import { ClientEmailNotifier } from './email/notifiers/client-email.notifier';
import { EmployeeEmailNotifier } from './email/notifiers/employee-email.notifier';
import { NotificationListener } from './notification.listener';
import { ClientSmsNotifier } from './sms/notifiers/client-sms.notifier';
import { EmployeeSmsNotifier } from './sms/notifiers/employee-sms.notifier';
import { SmsConfigService } from './sms/sms-config.service';
import { SmsNotificationContentService } from './sms/sms-notification-content.service';
import { SmsNotificationService } from './sms/sms-notification.service';

@Module({
  imports: [CompanyModule, AdminApiModule],
  providers: [
    NotificationListener,
    ClientEmailNotifier,
    EmployeeEmailNotifier,
    EmailConfigService,
    EmailNotificationService,
    EmailNotificationContentService,
    ClientSmsNotifier,
    EmployeeSmsNotifier,
    SmsConfigService,
    SmsNotificationService,
    SmsNotificationContentService
  ]
})
export class NotificationModule {}
