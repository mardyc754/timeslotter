import { Module } from '@nestjs/common';

import { MainPrismaService } from './main-prisma.service';

@Module({
  providers: [MainPrismaService],
  exports: [MainPrismaService]
})
export class MainPrismaModule {}
