import { Controller, Get, Post, Query } from '@nestjs/common';

import { PaymentService } from './payment.service';

@Controller('payments')
export class PaymentController {
  constructor(private paymentService: PaymentService) {}

  @Post('create-checkout-session')
  async createCheckoutSession() {
    return await this.paymentService.createCheckoutSession();
  }

  @Get('session-status')
  async getSessionStatus(@Query('sessionId') sessionId: string) {
    return await this.paymentService.getSessionStatus(sessionId);
  }
}
