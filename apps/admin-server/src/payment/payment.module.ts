import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { PaymentGatewayService } from './payment-gateway.service';
import { StripeGatewayConfigController } from './stripe-gateway-config.controller';
import { StripeProductService } from './stripe-product.service';

@Module({
  imports: [PrismaModule, HttpModule],
  providers: [PaymentGatewayService, StripeProductService],
  exports: [StripeProductService],
  controllers: [StripeGatewayConfigController]
})
export class PaymentModule {}
