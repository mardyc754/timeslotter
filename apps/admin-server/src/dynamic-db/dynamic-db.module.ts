import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { DynamicDbService } from './dynamic-db.service';

@Module({
  imports: [PrismaModule],
  providers: [DynamicDbService],
  exports: [DynamicDbService]
})
export class DynamicDbModule {}
