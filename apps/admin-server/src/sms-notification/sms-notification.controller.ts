import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Put
} from '@nestjs/common';
import { Company } from '@prisma/admin-client';

import { ZodValidationPipe } from '@/common/zod.pipe';

import {
  SmsGatewayConfigUpsert,
  SmsNotificationUpsertData,
  smsGatewayConfigUpsertSchema,
  smsNotificationUpsertSchema
} from '@/schemas/company';

import { SmsNotificationService } from './sms-notification.service';

@Controller('sms-notifications')
export class SmsNotificationController {
  constructor(private smsNotificationService: SmsNotificationService) {}

  @Put('/sms-gateway-config/:id')
  async createOrUpdateSmsGatewayConfig(
    @Param('id', ParseIntPipe) id: Company['id'],
    @Body(new ZodValidationPipe(smsGatewayConfigUpsertSchema))
    body: SmsGatewayConfigUpsert
  ) {
    return await this.smsNotificationService.createOrUpdateSmsGatewayConfig(
      id,
      body
    );
  }

  @Get('config/:companyId')
  async getSmsGatewayConfig(
    @Param('companyId', ParseIntPipe) companyId: Company['id']
  ) {
    return await this.smsNotificationService.getSmsGatewayConfig(companyId);
  }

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
