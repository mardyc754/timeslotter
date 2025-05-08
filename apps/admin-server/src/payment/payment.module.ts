import { Module } from '@nestjs/common';
import stripeModule from 'stripe';

import { STRIPE } from './constants';
import { PaymentService } from './payment.service';

@Module({
  providers: [
    PaymentService,
    {
      provide: STRIPE,
      useFactory: () => {
        return new stripeModule(process.env.STRIPE_SECRET_KEY!);
      }
    }
  ],
  exports: [PaymentService]
})
export class PaymentModule {}
