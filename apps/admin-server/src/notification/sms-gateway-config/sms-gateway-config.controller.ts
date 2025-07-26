import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Put,
  UseFilters
} from '@nestjs/common';
import { Company } from '@prisma/admin-client';

import { PrismaClientExceptionFilter } from '@/common/prisma-client-exception.filter';
import { ZodValidationPipe } from '@/common/zod.pipe';

import {
  SmsGatewayConfigUpsert,
  smsGatewayConfigUpsertSchema
} from '@/schemas/company';

import { SmsGatewayConfigService } from './sms-gateway-config.service';

@UseFilters(PrismaClientExceptionFilter)
@Controller('sms-gateway-config')
export class SmsGatewayConfigController {
  constructor(private smsGatewayConfigService: SmsGatewayConfigService) {}

  @Put(':id')
  async createOrUpdateSmsGatewayConfig(
    @Param('id', ParseIntPipe) id: Company['id'],
    @Body(new ZodValidationPipe(smsGatewayConfigUpsertSchema))
    body: SmsGatewayConfigUpsert
  ) {
    return await this.smsGatewayConfigService.createOrUpdateSmsGatewayConfig(
      id,
      body
    );
  }

  @Get(':companyId')
  async getSmsGatewayConfig(
    @Param('companyId', ParseIntPipe) companyId: Company['id']
  ) {
    return await this.smsGatewayConfigService.getSmsGatewayConfig(companyId);
  }
}
