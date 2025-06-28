import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { StripeServiceConnectionService } from './stripe-service-connection.service';

@Module({
  imports: [PrismaModule, HttpModule],
  providers: [StripeServiceConnectionService],
  exports: [StripeServiceConnectionService]
})
export class StripeModule {}
