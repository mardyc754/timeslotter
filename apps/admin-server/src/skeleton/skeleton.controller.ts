import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { Company } from '@prisma/admin-client';

import { SkeletonCompanyService } from './skeleton-company.service';
import { SkeletonStripeService } from './stripe.service';

@Controller('skeleton')
export class SkeletonController {
  constructor(
    private readonly skeletonCompanyService: SkeletonCompanyService,
    private readonly skeletonStripeService: SkeletonStripeService
  ) {}

  @Get('companies/:id')
  async getCompanyById(@Param('id', ParseIntPipe) id: Company['id']) {
    return await this.skeletonCompanyService.getCompanyByUserId(id);
  }

  @Get('stripe-gateway-config/:id')
  async getStripeGatewayConfig(@Param('id', ParseIntPipe) id: Company['id']) {
    return await this.skeletonStripeService.getStripeGatewayConfig(id);
  }
}
