import { CompanyModule } from '@/company/company.module';
import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { EmailConfigService } from './email/email-config.service';
import { EmailNotificationContentService } from './email/email-notification-content.service';
import { EmailNotificationController } from './email/email-notification.controller';
import { EmailNotificationService } from './email/email-notification.service';
import { ClientEmailNotifier } from './email/notifiers/client-email.notifier';
import { EmployeeEmailNotifier } from './email/notifiers/employee-email.notifier';
import { NotificationEventController } from './notification-event/notification-event.controller';
import { NotificationEventService } from './notification-event/notification-event.service';
import { NotificationListener } from './notification.listener';
import { ClientSmsNotifier } from './sms/notifiers/client-sms.notifier';
import { EmployeeSmsNotifier } from './sms/notifiers/employee-sms.notifier';
import { SmsConfigService } from './sms/sms-config.service';
import { SmsNotificationContentService } from './sms/sms-notification-content.service';
import { SmsNotificationController } from './sms/sms-notification.controller';
import { SmsNotificationService } from './sms/sms-notification.service';

@Module({
  imports: [PrismaModule, CompanyModule],
  providers: [
    NotificationListener,
    ClientEmailNotifier,
    EmployeeEmailNotifier,
    EmailConfigService,
    EmailNotificationContentService,
    EmailNotificationService,
    ClientSmsNotifier,
    EmployeeSmsNotifier,
    SmsConfigService,
    SmsNotificationContentService,
    SmsNotificationService,
    NotificationEventService
  ],
  controllers: [
    EmailNotificationController,
    NotificationEventController,
    SmsNotificationController
  ]
})
export class NotificationModule {}
