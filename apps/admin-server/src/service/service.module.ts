import { PaymentModule } from '@/payment/payment.module';
import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';

import { ServiceController } from './service.controller';
import { ServiceService } from './service.service';

@Module({
  imports: [PaymentModule, HttpModule],
  providers: [ServiceService],
  controllers: [ServiceController]
})
export class ServiceModule {}
