import {
  Body,
  Controller,
  Delete,
  Get,
  Headers,
  HttpCode,
  Param,
  ParseIntPipe,
  Put,
  UseFilters
} from '@nestjs/common';

import { PrismaClientExceptionFilter } from '@/common/prisma-client-exception.filter';
import { ZodValidationPipe } from '@/common/zod.pipe';

import {
  Company,
  PaymentGatewayConfigData,
  paymentGatewayConfigUpsertSchema
} from '@/schemas/company';

import { PaymentGatewayService } from './payment-gateway.service';

@UseFilters(PrismaClientExceptionFilter)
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
    data: PaymentGatewayConfigData,
    @Headers() headers: Record<string, string>
  ) {
    return await this.paymentGatewayService.changeStripeGatewayConfig(
      id,
      data,
      headers
    );
  }

  @Delete(':id')
  @HttpCode(204)
  async deleteStripeGatewayConfig(
    @Param('id', ParseIntPipe) id: Company['id'],
    @Headers() headers: Record<string, string>
  ) {
    return await this.paymentGatewayService.deleteStripeGatewayConfig(
      id,
      headers
    );
  }
}
