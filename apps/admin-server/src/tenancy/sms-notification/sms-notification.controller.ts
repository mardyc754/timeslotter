import {
  Body,
  Controller,
  Get,
  Headers,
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

  @Get('config/:notificationEventId')
  async getSmsNotificationConfig(
    @Param('notificationEventId', ParseIntPipe)
    notificationEventId: Company['id'],
    @Headers() headers: Record<string, string>
  ) {
    return await this.smsNotificationService.getSmsNotificationConfig(
      notificationEventId,
      headers
    );
  }

  @Put('config/:notificationEventId')
  async createOrUpdateSmsNotificationConfig(
    @Param('notificationEventId', ParseIntPipe)
    notificationEventId: Company['id'],
    @Body(new ZodValidationPipe(smsNotificationSchema))
    body: SmsNotificationData,
    @Headers() headers: Record<string, string>
  ) {
    return await this.smsNotificationService.createOrUpdateSmsNotificationConfig(
      notificationEventId,
      body,
      headers
    );
  }
}
