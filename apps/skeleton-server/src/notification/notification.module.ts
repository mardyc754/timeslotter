import { Module } from '@nestjs/common';

import { PrismaService } from '@/common/prisma.service';

import { ClientEmailNotifier } from './email/client-email.notifier';
import { EmailConfigService } from './email/email-config.service';
import { EmployeeEmailNotifier } from './email/employee-email.notifier';
import { NotificationListener } from './notification.listener';

@Module({
  providers: [
    NotificationListener,
    ClientEmailNotifier,
    EmployeeEmailNotifier,
    EmailConfigService,
    PrismaService
  ]
})
export class NotificationModule {}
