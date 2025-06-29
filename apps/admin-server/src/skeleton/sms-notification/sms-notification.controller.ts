import {
  Body,
  Controller,
  Get,
  Headers,
  Param,
  ParseIntPipe,
  Put
} from '@nestjs/common';
import { Company } from '@prisma/admin-client';

import { ZodValidationPipe } from '@/common/zod.pipe';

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
    notificationEventId: Company['id'],
    @Headers() headers: Record<string, string>
  ) {
    return await this.smsNotificationService.getSmsNotificationConfig(
      companyId,
      notificationEventId,
      headers
    );
  }

  @Put('config/:companyId/:notificationEventId')
  async createOrUpdateSmsNotificationConfig(
    @Param('companyId', ParseIntPipe) companyId: Company['id'],
    @Param('notificationEventId', ParseIntPipe)
    notificationEventId: Company['id'],
    @Body(new ZodValidationPipe(smsNotificationUpsertSchema))
    body: SmsNotificationUpsertData,
    @Headers() headers: Record<string, string>
  ) {
    return await this.smsNotificationService.createOrUpdateSmsNotificationConfig(
      companyId,
      notificationEventId,
      body,
      headers
    );
  }
}
