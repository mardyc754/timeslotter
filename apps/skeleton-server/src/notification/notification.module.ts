import { CompanyModule } from '@/tenancy/company/company.module';
import { PrismaModule } from '@/tenancy/prisma/prisma.module';
import { Module } from '@nestjs/common';

import { EmailConfigService } from './email/email-config.service';
import { EmailNotificationContentService } from './email/email-notification-content.service';
import { ClientEmailNotifier } from './email/notifiers/client-email.notifier';
import { EmployeeEmailNotifier } from './email/notifiers/employee-email.notifier';
import { NotificationListener } from './notification.listener';
import { ClientSmsNotifier } from './sms/notifiers/client-sms.notifier';
import { EmployeeSmsNotifier } from './sms/notifiers/employee-sms.notifier';
import { SmsConfigService } from './sms/sms-config.service';
import { SmsNotificationContentService } from './sms/sms-notification-content.service';

@Module({
  imports: [PrismaModule, CompanyModule],
  providers: [
    NotificationListener,
    ClientEmailNotifier,
    EmployeeEmailNotifier,
    EmailConfigService,
    EmailNotificationContentService,
    ClientSmsNotifier,
    EmployeeSmsNotifier,
    SmsConfigService,
    SmsNotificationContentService
  ]
})
export class NotificationModule {}
