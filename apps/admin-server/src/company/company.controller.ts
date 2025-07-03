import { User } from '@/auth/decorators/user.decorator';
import { JwtGuard } from '@/auth/guards/jwt.guard';
import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards
} from '@nestjs/common';
import { Company, Manager } from '@prisma/admin-client';

import { ZodValidationPipe } from '@/common/zod.pipe';

import {
  ChangeBookingRules,
  CompanyChangeData,
  CreateCompanyData,
  companyChangeDataSchema,
  createCompanySchema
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

  @Get('subdomain/:subdomain')
  async getCompanyBySubdomain(
    @Param('subdomain') subdomain: Company['subdomain']
  ) {
    const company = await this.companyService.getCompanyBySubdomain(subdomain);
    return company;
  }

  @Post()
  @UseGuards(JwtGuard)
  async createCompany(
    @Body(new ZodValidationPipe(createCompanySchema))
    body: CreateCompanyData,
    @User('id') managerId: Manager['id'] // Assuming managerId is the id of the user creating the company
  ) {
    console.log('Creating company with user ID:', managerId);
    return await this.companyService.createCompany(body, managerId);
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
    return await this.companyService.changeBookingRules({
      companyId: id,
      ...body
    });
  }
}
