import { PaymentModule } from '@/payment/payment.module';
import { Module } from '@nestjs/common';

import { ApiModule } from '../api/api.module';
import { ServiceController } from './service.controller';
import { ServiceService } from './service.service';

@Module({
  imports: [PaymentModule, ApiModule],
  providers: [ServiceService],
  controllers: [ServiceController]
})
export class ServiceModule {}
