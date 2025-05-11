import { Module } from '@nestjs/common';
import stripeModule from 'stripe';

import { PrismaModule } from '@/common/prisma.module';

import { STRIPE } from './constants';
import { PaymentGatewayService } from './payment-gateway.service';
import { PaymentController } from './payment.controller';
import { StripeProductService } from './stripe-product.service';

@Module({
  imports: [PrismaModule],
  providers: [
    PaymentGatewayService,
    StripeProductService,
    {
      provide: STRIPE,
      useFactory: () => {
        return new stripeModule(process.env.STRIPE_SECRET_KEY!);
      }
    }
  ],
  exports: [StripeProductService],
  controllers: [PaymentController]
})
export class PaymentModule {}
