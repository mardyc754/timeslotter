import { User } from '@/auth/decorators/user.decorator';
import { JwtGuard } from '@/auth/guards/jwt.guard';
import {
  Body,
  Controller,
  Get,
  Headers,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseFilters,
  UseGuards
} from '@nestjs/common';
import { Company, Manager } from '@prisma/admin-client';
import { type ChangeBookingRules } from '@timeslotter/validation-schemas/forms/bookingRules';
import {
  type CompanyChangeData,
  type CreateCompanyData,
  companyChangeDataSchema,
  createCompanySchema
} from '@timeslotter/validation-schemas/forms/company';

import { PrismaClientExceptionFilter } from '@/common/prisma-client-exception.filter';
import { ZodValidationPipe } from '@/common/zod.pipe';

import { CompanyService } from './company.service';

@UseFilters(PrismaClientExceptionFilter)
@Controller('companies')
export class CompanyController {
  constructor(private companyService: CompanyService) {}

  @Get('current')
  async getCurrentCompany(@Headers('x-tenant-id') id: Company['subdomain']) {
    const company = await this.companyService.getCompanyByTenantId(id);
    return company;
  }

  @Get(':id')
  async getCompanyById(@Param('id', ParseIntPipe) id: Company['id']) {
    const company = await this.companyService.getCompanyById(id);
    return company;
  }

  @Get('user/:userId')
  async getCompanyByUserId(
    @Param('userId', ParseIntPipe) userId: Manager['id']
  ) {
    const company = await this.companyService.getCompanyByUserId(userId);
    return company;
  }

  @Post()
  @UseGuards(JwtGuard)
  async createCompany(
    @Body(new ZodValidationPipe(createCompanySchema))
    body: CreateCompanyData,
    @Headers() headers: Record<string, string>,
    @User('id') managerId: Manager['id'] // Assuming managerId is the id of the user creating the company
  ) {
    return await this.companyService.createCompany(body, managerId, headers);
  }

  @Put(':id')
  @UseGuards(JwtGuard)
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
    return await this.companyService.changeBookingRules(id, {
      ...body,
      freeWeekdays: body.freeWeekdays.map((day) => day.value)
    });
  }
}
