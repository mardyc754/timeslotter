import { PrismaModule } from '@/prisma/prisma.module';
import { Module } from '@nestjs/common';

import { SmsNotificationController } from './sms-notification.controller';
import { SmsNotificationService } from './sms-notification.service';

@Module({
  imports: [PrismaModule],
  providers: [SmsNotificationService],
  exports: [SmsNotificationService],
  controllers: [SmsNotificationController]
})
export class SmsNotificationModule {}
