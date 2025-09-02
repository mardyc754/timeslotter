import { PrismaClientExceptionFilter } from '@/prisma/prisma-client-exception.filter';
import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Put,
  UseFilters
} from '@nestjs/common';
import { Company } from '@timeslotter/db-admin';
import {
  type SmsGatewayData,
  smsGatewaySchema
} from '@timeslotter/validation-schemas/forms/sms';

import { ZodValidationPipe } from '@/common/zod.pipe';

import { SmsGatewayConfigService } from './sms-gateway-config.service';

@UseFilters(PrismaClientExceptionFilter)
@Controller('admin/sms-gateway-config')
export class SmsGatewayConfigController {
  constructor(private smsGatewayConfigService: SmsGatewayConfigService) {}

  @Put(':id')
  async createOrUpdateSmsGatewayConfig(
    @Param('id', ParseIntPipe) id: Company['id'],
    @Body(new ZodValidationPipe(smsGatewaySchema))
    body: SmsGatewayData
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
