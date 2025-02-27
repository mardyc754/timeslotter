import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Put
} from '@nestjs/common';
import { Company } from '@prisma/client';

import { ZodValidationPipe } from '@/common/zod.pipe';

import {
  ChangeBookingRules,
  CompanyChangeData,
  EmailServerConfigUpsert,
  companyChangeDataSchema,
  emailServerConfigUpsertSchema
} from '@/schemas/company';

import { CompanyService } from './company.service';

@Controller('companies')
export class CompanyController {
  constructor(private companyService: CompanyService) {}

  @Get(':id')
  async getCompanyById(@Param('id', ParseIntPipe) id: Company['id']) {
    const company = await this.companyService.getCompanyById(id);
    return company;
  }

  @Get('user/:userId')
  async getCompanyByUserId(@Param('userId', ParseIntPipe) userId: number) {
    const company = await this.companyService.getCompanyByUserId(userId);
    return company;
  }

  @Put(':id')
  async changeCompanyData(
    @Param('id', ParseIntPipe) id: Company['id'],
    @Body(new ZodValidationPipe(companyChangeDataSchema))
    body: CompanyChangeData
  ) {
    return await this.companyService.changeCompanyData({
      id,
      ...body
    });
  }

  @Put(':id/booking-rules')
  async changeBookingRules(
    @Param('id', ParseIntPipe) id: Company['id'],
    @Body() body: ChangeBookingRules
  ) {
    return await this.companyService.changeBookingRules({
      companyId: id,
      ...body
    });
  }

  @Put(':id/email-server-config')
  async createOrUpdateEmailServerConfig(
    @Param('id', ParseIntPipe) id: Company['id'],
    @Body(new ZodValidationPipe(emailServerConfigUpsertSchema))
    body: EmailServerConfigUpsert
  ) {
    return await this.companyService.createOrUpdateEmailServerConfig(id, body);
  }
}
