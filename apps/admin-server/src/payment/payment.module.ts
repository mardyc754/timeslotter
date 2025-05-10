import { Module } from '@nestjs/common';
import stripeModule from 'stripe';

import { PrismaModule } from '@/common/prisma.module';

import { STRIPE } from './constants';
import { PaymentGatewayService } from './payment-gateway.service';
import { PaymentController } from './payment.controller';
import { PaymentService } from './payment.service';

@Module({
  imports: [PrismaModule],
  providers: [
    PaymentGatewayService,
    PaymentService,
    {
      provide: STRIPE,
      useFactory: () => {
        return new stripeModule(process.env.STRIPE_SECRET_KEY!);
      }
    }
  ],
  exports: [PaymentService],
  controllers: [PaymentController]
})
export class PaymentModule {}
