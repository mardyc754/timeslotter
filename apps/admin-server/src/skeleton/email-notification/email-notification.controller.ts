import {
  Body,
  Controller,
  Get,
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
    notificationEventId: EmailNotification['id']
  ) {
    return await this.emailNotificationService.getEmailNotificationConfig(
      companyId,
      notificationEventId
    );
  }

  @Put('config/:companyId/:notificationEventId')
  async createOrUpdateEmailNotificationConfig(
    @Param('companyId', ParseIntPipe) companyId: Company['id'],
    @Param('notificationEventId', ParseIntPipe)
    notificationEventId: EmailNotification['id'],
    @Body(new ZodValidationPipe(emailNotificationUpsertSchema))
    body: EmailNotificationUpsertData
  ) {
    return await this.emailNotificationService.createOrUpdateEmailNotificationConfig(
      companyId,
      notificationEventId,
      body
    );
  }
}
