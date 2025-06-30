import { StripeModule } from '@/skeleton-components/stripe/stripe.module';
import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { PaymentGatewayService } from './payment-gateway.service';
import { StripeGatewayConfigController } from './stripe-gateway-config.controller';

@Module({
  imports: [PrismaModule, StripeModule],
  providers: [PaymentGatewayService],
  controllers: [StripeGatewayConfigController]
})
export class PaymentModule {}
