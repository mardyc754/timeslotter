import { CompanyModule } from '@/tenancy/company/company.module';
import { PrismaModule } from '@/tenancy/prisma/prisma.module';
import { Module } from '@nestjs/common';

import { PaymentModule } from '../payment/payment.module';
import { ServiceController } from './service.controller';
import { ServiceService } from './service.service';

@Module({
  imports: [PaymentModule, CompanyModule, PrismaModule],
  providers: [ServiceService],
  controllers: [ServiceController]
})
export class ServiceModule {}
