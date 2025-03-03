import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { EmailNotificationController } from './email-notification.controller';
import { EmailNotificationService } from './email-notification.service';

@Module({
  imports: [PrismaModule],
  controllers: [EmailNotificationController],
  providers: [EmailNotificationService]
})
export class EmailNotificationModule {}
