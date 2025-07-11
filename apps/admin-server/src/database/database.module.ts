import { LookupTableModule } from '@/skeleton-components/lookup-table/lookup-table.module';
import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { DatabaseService } from './database.service';

@Module({
  imports: [LookupTableModule, PrismaModule],
  providers: [DatabaseService],
  exports: [DatabaseService]
})
export class DatabaseModule {}
