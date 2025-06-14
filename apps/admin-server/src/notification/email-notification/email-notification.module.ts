import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';

import { EmailNotificationController } from './email-notification.controller';
import { EmailNotificationService } from './email-notification.service';

@Module({
  imports: [HttpModule],
  controllers: [EmailNotificationController],
  providers: [EmailNotificationService],
  exports: [EmailNotificationService]
})
export class EmailNotificationModule {}
