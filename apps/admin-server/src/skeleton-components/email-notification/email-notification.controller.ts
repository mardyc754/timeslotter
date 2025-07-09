import {
  Body,
  Controller,
  Get,
  Headers,
  Param,
  ParseIntPipe,
  Put
} from '@nestjs/common';
import { EmailNotification } from '@timeslotter/skeleton-db';

import { ZodValidationPipe } from '@/common/zod.pipe';

import {
  EmailNotificationUpsertData,
  emailNotificationUpsertSchema
} from '@/schemas/company';

import { EmailNotificationService } from './email-notification.service';

@Controller('email-notifications')
export class EmailNotificationController {
  constructor(private emailNotificationService: EmailNotificationService) {}

  @Get('config/:notificationEventId')
  async getEmailNotificationConfig(
    @Param('notificationEventId', ParseIntPipe)
    notificationEventId: EmailNotification['id'],
    @Headers() headers: Record<string, string>
  ) {
    return await this.emailNotificationService.getEmailNotificationConfig(
      notificationEventId,
      headers
    );
  }

  @Put('config/:notificationEventId')
  async createOrUpdateEmailNotificationConfig(
    @Param('notificationEventId', ParseIntPipe)
    notificationEventId: EmailNotification['id'],
    @Body(new ZodValidationPipe(emailNotificationUpsertSchema))
    body: EmailNotificationUpsertData,
    @Headers() headers: Record<string, string>
  ) {
    return await this.emailNotificationService.createOrUpdateEmailNotificationConfig(
      notificationEventId,
      body,
      headers
    );
  }
}
