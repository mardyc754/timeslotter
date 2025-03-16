import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { ClientEmailNotifier } from './email/client-email.notifier';
import { EmailConfigService } from './email/email-config.service';
import { EmailNotificationService } from './email/email-notification.service';
import { EmployeeEmailNotifier } from './email/employee-email.notifier';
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
