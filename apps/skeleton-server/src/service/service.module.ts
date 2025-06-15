import { PaymentModule } from '@/payment/payment.module';
import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { ServiceController } from './service.controller';
import { ServiceService } from './service.service';
import { StripeProductController } from './stripe-product.controller';
import { StripeProductService } from './stripe-product.service';

@Module({
  imports: [PrismaModule, PaymentModule],
  providers: [ServiceService, StripeProductService],
  controllers: [ServiceController, StripeProductController]
})
export class ServiceModule {}
