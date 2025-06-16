import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Put
} from '@nestjs/common';
import { NotificationEvent } from '@prisma/client';

import { ZodValidationPipe } from '@/common/zod.pipe';

import type { Company } from '@/schemas/company';
import {
  SmsNotificationUpsertData,
  smsNotificationUpsertSchema
} from '@/schemas/company';

import { SmsNotificationService } from './sms-notification.service';

@Controller('sms-notifications')
export class SmsNotificationController {
  constructor(private smsNotificationService: SmsNotificationService) {}

  @Get('config/:companyId/:notificationEventId')
  async getSmsNotificationConfig(
    @Param('companyId', ParseIntPipe) companyId: Company['id'],
    @Param('notificationEventId', ParseIntPipe)
    notificationEventId: NotificationEvent['id']
  ) {
    return await this.smsNotificationService.getSmsNotificationConfig(
      companyId,
      notificationEventId
    );
  }

  @Put('config/:companyId/:notificationEventId')
  async createOrUpdateSmsNotificationConfig(
    @Param('companyId', ParseIntPipe) companyId: Company['id'],
    @Param('notificationEventId', ParseIntPipe)
    notificationEventId: Company['id'],
    @Body(new ZodValidationPipe(smsNotificationUpsertSchema))
    body: SmsNotificationUpsertData
  ) {
    return await this.smsNotificationService.createOrUpdateSmsNotificationConfig(
      companyId,
      notificationEventId,
      body
    );
  }
}
