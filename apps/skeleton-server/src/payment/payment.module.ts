import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { PaymentController } from './payment.controller';
import { PaymentService } from './payment.service';

@Module({
  imports: [PrismaModule],
  providers: [PaymentService],
  controllers: [PaymentController]
})
export class PaymentModule {}
