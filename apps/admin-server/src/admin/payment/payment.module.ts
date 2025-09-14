import { PrismaModule } from '@/prisma/prisma.module';
import { StripeModule } from '@/tenancy/stripe/stripe.module';
import { Module } from '@nestjs/common';

import { PaymentGatewayService } from './payment-gateway.service';
import { StripeGatewayConfigController } from './stripe-gateway-config.controller';

@Module({
  imports: [PrismaModule, StripeModule],
  providers: [PaymentGatewayService],
  controllers: [StripeGatewayConfigController]
})
export class PaymentModule {}
