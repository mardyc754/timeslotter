import {
  Body,
  Controller,
  Get,
  Headers,
  Param,
  ParseIntPipe,
  Post,
  Query,
  RawBody
} from '@nestjs/common';

import { ZodValidationPipe } from '@/common/zod.pipe';

import type { Company } from '@/schemas/company';
import {
  CreateCheckoutSessionData,
  createCheckoutSessionSchema
} from '@/schemas/payment';

import { PaymentService } from './payment.service';

@Controller('payments')
export class PaymentController {
  constructor(private paymentService: PaymentService) {}

  @Post('create-checkout-session/:companyId')
  async createCheckoutSession(
    @Param('companyId', ParseIntPipe) companyId: Company['id'],
    @Body(new ZodValidationPipe(createCheckoutSessionSchema))
    createCheckoutSessionData: CreateCheckoutSessionData
  ) {
    return await this.paymentService.createCheckoutSession(
      companyId,
      createCheckoutSessionData
    );
  }

  @Get('session-status/:companyId')
  async getSessionStatus(
    @Param('companyId', ParseIntPipe) companyId: Company['id'],
    @Query('sessionId') sessionId: string
  ) {
    return await this.paymentService.getSessionStatus(companyId, sessionId);
  }

  @Get('publishable-key/:companyId')
  async getPublishableKey(
    @Param('companyId', ParseIntPipe) companyId: Company['id']
  ) {
    return await this.paymentService.getPublishableKey(companyId);
  }

  @Post('webhook/:companyId')
  async handleWebhook(
    @Param('companyId', ParseIntPipe) companyId: Company['id'],
    @RawBody() body: string | Buffer,
    @Headers('stripe-signature') stripeSignature: string
  ) {
    return await this.paymentService.handleWebhook(
      companyId,
      stripeSignature,
      body
    );
  }
}
