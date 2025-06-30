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
  Company,
  EmailNotificationUpsertData,
  emailNotificationUpsertSchema
} from '@/schemas/company';

import { EmailNotificationService } from './email-notification.service';

@Controller('email-notifications')
export class EmailNotificationController {
  constructor(private emailNotificationService: EmailNotificationService) {}

  @Get('config/:companyId/:notificationEventId')
  async getEmailNotificationConfig(
    @Param('companyId', ParseIntPipe) companyId: Company['id'],
    @Param('notificationEventId', ParseIntPipe)
    notificationEventId: EmailNotification['id'],
    @Headers() headers: Record<string, string>
  ) {
    return await this.emailNotificationService.getEmailNotificationConfig(
      companyId,
      notificationEventId,
      headers
    );
  }

  @Put('config/:companyId/:notificationEventId')
  async createOrUpdateEmailNotificationConfig(
    @Param('companyId', ParseIntPipe) companyId: Company['id'],
    @Param('notificationEventId', ParseIntPipe)
    notificationEventId: EmailNotification['id'],
    @Body(new ZodValidationPipe(emailNotificationUpsertSchema))
    body: EmailNotificationUpsertData,
    @Headers() headers: Record<string, string>
  ) {
    return await this.emailNotificationService.createOrUpdateEmailNotificationConfig(
      companyId,
      notificationEventId,
      body,
      headers
    );
  }
}
