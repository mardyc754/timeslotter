import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { EmailConfigService } from './email/email-config.service';
import { EmailNotificationService } from './email/email-notification.service';
import { ClientEmailNotifier } from './email/notifiers/client-email.notifier';
import { EmployeeEmailNotifier } from './email/notifiers/employee-email.notifier';
import { NotificationListener } from './notification.listener';
import { ClientSmsNotifier } from './sms/notifiers/client-sms.notifier';
import { EmployeeSmsNotifier } from './sms/notifiers/employee-sms.notifier';
import { SmsConfigService } from './sms/sms-config.service';
import { SmsNotificationService } from './sms/sms-notification.service';

@Module({
  imports: [PrismaModule],
  providers: [
    NotificationListener,
    ClientEmailNotifier,
    EmployeeEmailNotifier,
    EmailConfigService,
    EmailNotificationService,
    ClientSmsNotifier,
    EmployeeSmsNotifier,
    SmsConfigService,
    SmsNotificationService
  ]
})
export class NotificationModule {}
