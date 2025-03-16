import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { EmailConfigService } from './email/email-config.service';
import { EmailNotificationService } from './email/email-notification.service';
import { ClientEmailNotifier } from './email/notifiers/client-email.notifier';
import { EmployeeEmailNotifier } from './email/notifiers/employee-email.notifier';
import { NotificationListener } from './notification.listener';

@Module({
  imports: [PrismaModule],
  providers: [
    NotificationListener,
    ClientEmailNotifier,
    EmployeeEmailNotifier,
    EmailConfigService,
    EmailNotificationService
  ]
})
export class NotificationModule {}
