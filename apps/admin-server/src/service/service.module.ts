import { DynamicDbModule } from '@/dynamic-db/dynamic-db.module';
import { PaymentModule } from '@/payment/payment.module';
import { Module } from '@nestjs/common';

import { ServiceController } from './service.controller';
import { ServiceService } from './service.service';

@Module({
  imports: [PaymentModule, DynamicDbModule],
  providers: [ServiceService],
  controllers: [ServiceController]
})
export class ServiceModule {}
