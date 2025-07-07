import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  UseGuards
} from '@nestjs/common';
import { Company, DatabaseConfig } from '@prisma/admin-client';

import { CompanyGuard } from './guards/company.guard';
import { SkeletonCompanyService } from './skeleton-company.service';
import { SkeletonStripeService } from './stripe.service';

@Controller('skeleton')
@UseGuards(CompanyGuard)
export class SkeletonController {
  constructor(
    private readonly skeletonCompanyService: SkeletonCompanyService,
    private readonly skeletonStripeService: SkeletonStripeService
  ) {}

  @Get('companies/:id')
  async getCompanyById(@Param('id', ParseIntPipe) id: Company['id']) {
    return await this.skeletonCompanyService.getCompanyByUserId(id);
  }

  @Get('companies/subdomain/:subdomain')
  async getCompanyBySubdomain(
    @Param('subdomain') subdomain: Company['subdomain']
  ) {
    const company =
      await this.skeletonCompanyService.getCompanyBySubdomain(subdomain);
    return company;
  }

  @Get('companies/database-url/id/:id')
  async getDatabaseUrlById(
    @Param('id', ParseIntPipe) id: DatabaseConfig['id']
  ) {
    const databaseUrl =
      await this.skeletonCompanyService.getDatabaseUrlById(id);
    return databaseUrl;
  }

  @Get('companies/database-url/:subdomain')
  async getDatabaseUrl(@Param('subdomain') subdomain: Company['subdomain']) {
    const databaseUrl =
      await this.skeletonCompanyService.getDatabaseUrl(subdomain);
    return databaseUrl;
  }

  @Get('stripe-gateway-config/:id')
  async getStripeGatewayConfig(@Param('id', ParseIntPipe) id: Company['id']) {
    return await this.skeletonStripeService.getStripeGatewayConfig(id);
  }
}
