import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Put
} from '@nestjs/common';
import { Company, EmailNotification } from '@timeslotter/db-admin';
import {
  type EmailNotificationEventData,
  emailNotificationEventDataSchema
} from '@timeslotter/validation-schemas/forms/email';

import { ZodValidationPipe } from '@/common/zod.pipe';

import { EmailNotificationService } from './email-notification.service';

@Controller('admin/email-notifications')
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
    @Body(new ZodValidationPipe(emailNotificationEventDataSchema))
    body: EmailNotificationEventData
  ) {
    return await this.emailNotificationService.createOrUpdateEmailNotificationConfig(
      companyId,
      notificationEventId,
      body
    );
  }
}
