import { PrismaModule } from '@/prisma/prisma.module';
import { Module } from '@nestjs/common';

import { EmailNotificationController } from './email-notification.controller';
import { EmailNotificationService } from './email-notification.service';

@Module({
  imports: [PrismaModule],
  providers: [EmailNotificationService],
  controllers: [EmailNotificationController]
})
export class EmailNotificationModule {}
