import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { ApiModule } from '../api/api.module';
import { StripeServiceConnectionService } from './stripe-service-connection.service';

@Module({
  imports: [PrismaModule, ApiModule],
  providers: [StripeServiceConnectionService],
  exports: [StripeServiceConnectionService]
})
export class StripeModule {}
