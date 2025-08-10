import { Module } from '@nestjs/common';

import { PrismaService } from '@/common/prisma.service';

import { SkeletonCacheModule } from './cache/cache.module';

@Module({
  providers: [PrismaService],
  exports: [PrismaService],
  imports: [SkeletonCacheModule]
})
export class PrismaModule {}
