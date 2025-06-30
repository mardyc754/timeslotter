import { Module } from '@nestjs/common';

import { ApiModule } from '../api/api.module';
import { EmailNotificationController } from './email-notification.controller';
import { EmailNotificationService } from './email-notification.service';

@Module({
  imports: [ApiModule],
  providers: [EmailNotificationService],
  controllers: [EmailNotificationController]
})
export class EmailNotificationModule {}
