import { Body, Controller, Get, Post, Query } from '@nestjs/common';

import { ZodValidationPipe } from '@/common/zod.pipe';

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
    createCheckoutSessionData: CreateCheckoutSessionData
  ) {
    return await this.paymentService.createCheckoutSession(
      createCheckoutSessionData
    );
  }

  @Get('session-status')
  async getSessionStatus(@Query('sessionId') sessionId: string) {
    return await this.paymentService.getSessionStatus(sessionId);
  }
}
