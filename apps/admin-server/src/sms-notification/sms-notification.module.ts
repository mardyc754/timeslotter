import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { SmsNotificationController } from './sms-notification.controller';
import { SmsNotificationService } from './sms-notification.service';

@Module({
  imports: [PrismaModule],
  providers: [SmsNotificationService],
  controllers: [SmsNotificationController]
})
export class SmsNotificationModule {}
