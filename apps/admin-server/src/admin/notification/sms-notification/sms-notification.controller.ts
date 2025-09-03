import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Put
} from '@nestjs/common';
import { Company } from '@timeslotter/db-admin';
import {
  type SmsNotificationData,
  smsNotificationSchema
} from '@timeslotter/validation-schemas/forms/sms';

import { ZodValidationPipe } from '@/common/zod.pipe';

import { SmsNotificationService } from './sms-notification.service';

@Controller('admin/sms-notifications')
export class SmsNotificationController {
  constructor(private smsNotificationService: SmsNotificationService) {}

  @Get('config/:companyId/:notificationEventId')
  async getSmsNotificationConfig(
    @Param('companyId', ParseIntPipe) companyId: Company['id'],
    @Param('notificationEventId', ParseIntPipe)
    notificationEventId: Company['id']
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
    @Body(new ZodValidationPipe(smsNotificationSchema))
    body: SmsNotificationData
  ) {
    return await this.smsNotificationService.createOrUpdateSmsNotificationConfig(
      companyId,
      notificationEventId,
      body
    );
  }
}
