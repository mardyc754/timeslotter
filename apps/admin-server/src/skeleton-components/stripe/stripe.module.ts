import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { ApiModule } from '../api/api.module';
import { StripeConnectionService } from './stripe-connection.service';

@Module({
  imports: [PrismaModule, ApiModule],
  providers: [StripeConnectionService],
  exports: [StripeConnectionService]
})
export class StripeModule {}
