import { PaymentModule } from '@/payment/payment.module';
import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { ServiceController } from './service.controller';
import { ServiceService } from './service.service';

@Module({
  imports: [PrismaModule, PaymentModule],
  providers: [ServiceService],
  controllers: [ServiceController]
})
export class ServiceModule {}
