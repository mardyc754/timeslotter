import { Body, Controller, Param, ParseIntPipe, Put } from '@nestjs/common';

import { ZodValidationPipe } from '@/common/zod.pipe';

import {
  UpdateStripeServicesForNewGatewayConfigData,
  updateStripeServicesForNewGatewayConfigSchema
} from '@/schemas/payment';

import { StripeProductService } from './stripe-product.service';

@Controller('stripe-products')
export class StripeProductController {
  constructor(private readonly stripeProductService: StripeProductService) {}

  @Put(':companyId')
  async updateServicesToGatewayConfig(
    @Param('companyId', ParseIntPipe) companyId: number,
    @Body(new ZodValidationPipe(updateStripeServicesForNewGatewayConfigSchema))
    payload: UpdateStripeServicesForNewGatewayConfigData
  ) {
    return await this.stripeProductService.updateServicesToGatewayConfig(
      companyId,
      payload
    );
  }

  @Put(':companyId/connect')
  async connectAllServicesToGatewayConfig(
    @Param('companyId', ParseIntPipe) companyId: number
  ) {
    return await this.stripeProductService.connectAllServicesToGatewayConfig(
      companyId
    );
  }

  @Put(':companyId/disconnect')
  async disconnectAllServicesFromGatewayConfig(
    @Param('companyId', ParseIntPipe) companyId: number
  ) {
    return await this.stripeProductService.disconnectAllServicesFromGatewayConfig(
      companyId
    );
  }
}
