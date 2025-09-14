import { CompanyModule } from '@/tenancy/company/company.module';
import { PrismaModule } from '@/tenancy/prisma/prisma.module';
import { Module } from '@nestjs/common';

import { PaymentController } from './payment.controller';
import { PaymentService } from './payment.service';

@Module({
  imports: [CompanyModule, PrismaModule],
  providers: [PaymentService],
  controllers: [PaymentController]
})
export class PaymentModule {}
