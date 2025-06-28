import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { PaymentGatewayService } from './payment-gateway.service';
import { StripeGatewayConfigController } from './stripe-gateway-config.controller';
import { StripeServiceConnectionService } from './stripe-service-connection.service';

@Module({
  imports: [PrismaModule, HttpModule],
  providers: [PaymentGatewayService, StripeServiceConnectionService],
  exports: [StripeServiceConnectionService],
  controllers: [StripeGatewayConfigController]
})
export class PaymentModule {}
