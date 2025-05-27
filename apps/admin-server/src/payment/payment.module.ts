import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { PaymentGatewayService } from './payment-gateway.service';
import { PaymentController } from './payment.controller';
import { StripeProductService } from './stripe-product.service';

@Module({
  imports: [PrismaModule],
  providers: [PaymentGatewayService, StripeProductService],
  exports: [StripeProductService],
  controllers: [PaymentController]
})
export class PaymentModule {}
