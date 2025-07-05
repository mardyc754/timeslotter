import {
  Body,
  Controller,
  Get,
  Headers,
  Param,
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

  @Post('create-checkout-session')
  async createCheckoutSession(
    @Body(new ZodValidationPipe(createCheckoutSessionSchema))
    createCheckoutSessionData: CreateCheckoutSessionData,
    @Headers() headers: Record<string, string>
  ) {
    return await this.paymentService.createCheckoutSession(
      createCheckoutSessionData,
      headers
    );
  }

  @Get('session-status')
  async getSessionStatus(
    @Query('sessionId') sessionId: string,
    @Headers() headers: Record<string, string>
  ) {
    return await this.paymentService.getSessionStatus(sessionId, headers);
  }

  @Get('publishable-key')
  async getPublishableKey(@Headers() headers: Record<string, string>) {
    // @Param('companyId', ParseIntPipe) companyId: Company['id']
    return await this.paymentService.getPublishableKey(headers);
  }

  @Post('webhook/:subdomain')
  async handleWebhook(
    @Param('subdomain') companySubdomain: Company['subdomain'],
    @RawBody() body: string | Buffer,
    @Headers('stripe-signature') stripeSignature: string
  ) {
    return await this.paymentService.handleWebhook(
      companySubdomain,
      stripeSignature,
      body
    );
  }
}
