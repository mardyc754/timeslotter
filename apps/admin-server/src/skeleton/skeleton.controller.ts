import {
  Controller,
  Get,
  Param,
  ParseBoolPipe,
  ParseIntPipe,
  Query,
  UseGuards
} from '@nestjs/common';
import { Company, DatabaseConfig } from '@prisma/admin-client';

import { TenantGuard } from './guards/tenant.guard';
import { SkeletonCompanyService } from './skeleton-company.service';
import { SkeletonStripeService } from './stripe.service';

@Controller('skeleton')
@UseGuards(TenantGuard)
export class SkeletonController {
  constructor(
    private readonly skeletonCompanyService: SkeletonCompanyService,
    private readonly skeletonStripeService: SkeletonStripeService
  ) {}

  @Get('companies/:id')
  async getCompanyById(
    @Param('id', ParseIntPipe) id: Company['id'],
    @Query('includeManagers', ParseBoolPipe) includeManagers?: boolean
  ) {
    return await this.skeletonCompanyService.getCompanyById(
      id,
      includeManagers
    );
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

  @Get('stripe-gateway-config')
  async getStripeGatewayConfig(@Query('tenantId') tenantId: string) {
    return await this.skeletonStripeService.getStripeGatewayConfig(tenantId);
  }
}
