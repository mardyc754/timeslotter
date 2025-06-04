import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Put
} from '@nestjs/common';
import { EmailNotification } from '@prisma/admin-client';

import { ZodValidationPipe } from '@/common/zod.pipe';

import {
  Company,
  EmailNotificationUpsertData,
  EmailServerConfigUpsert,
  emailNotificationUpsertSchema,
  emailServerConfigUpsertSchema
} from '@/schemas/company';

import { EmailNotificationService } from './email-notification.service';

@Controller('email-notifications')
export class EmailNotificationController {
  constructor(private emailNotificationService: EmailNotificationService) {}

  @Put('/email-server-config/:id')
  async createOrUpdateEmailServerConfig(
    @Param('id', ParseIntPipe) id: Company['id'],
    @Body(new ZodValidationPipe(emailServerConfigUpsertSchema))
    body: EmailServerConfigUpsert
  ) {
    return await this.emailNotificationService.createOrUpdateEmailServerConfig(
      id,
      body
    );
  }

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
