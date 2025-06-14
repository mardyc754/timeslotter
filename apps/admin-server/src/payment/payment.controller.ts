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

@Controller('payments')
export class PaymentController {
  constructor(private readonly paymentGatewayService: PaymentGatewayService) {}

  @Get('stripe-gateway-config/:id')
  async getStripeGatewayConfig(@Param('id', ParseIntPipe) id: Company['id']) {
    return await this.paymentGatewayService.getStripeGatewayConfig(id);
  }

  @Put('stripe-gateway-config/:id')
  async updateStripeGatewayConfig(
    @Param('id', ParseIntPipe) id: Company['id'],
    @Body(new ZodValidationPipe(paymentGatewayConfigUpsertSchema))
    data: PaymentGatewayConfigData
  ) {
    return await this.paymentGatewayService.changeStripeGatewayConfig(id, data);
  }

  @Delete('stripe-gateway-config/:id')
  @HttpCode(204)
  async deleteStripeGatewayConfig(
    @Param('id', ParseIntPipe) id: Company['id']
  ) {
    return await this.paymentGatewayService.deleteStripeGatewayConfig(id);
  }
}
