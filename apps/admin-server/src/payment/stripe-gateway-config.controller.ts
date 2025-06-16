import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Put
} from '@nestjs/common';

import { ZodValidationPipe } from '@/common/zod.pipe';

import {
  Company,
  PaymentGatewayConfigData,
  paymentGatewayConfigUpsertSchema
} from '@/schemas/company';

import { PaymentGatewayService } from './payment-gateway.service';

@Controller('stripe-gateway-config')
export class StripeGatewayConfigController {
  constructor(private readonly paymentGatewayService: PaymentGatewayService) {}

  @Get(':id')
  async getStripeGatewayConfig(@Param('id', ParseIntPipe) id: Company['id']) {
    return await this.paymentGatewayService.getStripeGatewayConfig(id);
  }

  @Put(':id')
  async updateStripeGatewayConfig(
    @Param('id', ParseIntPipe) id: Company['id'],
    @Body(new ZodValidationPipe(paymentGatewayConfigUpsertSchema))
    data: PaymentGatewayConfigData
  ) {
    return await this.paymentGatewayService.changeStripeGatewayConfig(id, data);
  }

  @Delete(':id')
  @HttpCode(204)
  async deleteStripeGatewayConfig(
    @Param('id', ParseIntPipe) id: Company['id']
  ) {
    return await this.paymentGatewayService.deleteStripeGatewayConfig(id);
  }
}
