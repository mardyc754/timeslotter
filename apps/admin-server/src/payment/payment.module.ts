import { StripeModule } from '@/skeleton/stripe/stripe.module';
import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { PaymentGatewayService } from './payment-gateway.service';
import { StripeGatewayConfigController } from './stripe-gateway-config.controller';

@Module({
  imports: [PrismaModule, HttpModule, StripeModule],
  providers: [PaymentGatewayService],
  controllers: [StripeGatewayConfigController]
})
export class PaymentModule {}
