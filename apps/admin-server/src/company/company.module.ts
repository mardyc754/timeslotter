import { DatabaseModule } from '@/database/database.module';
import { LookupTableModule } from '@/skeleton-components/lookup-table/lookup-table.module';
import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { CompanyController } from './company.controller';
import { CompanyService } from './company.service';

@Module({
  imports: [PrismaModule, DatabaseModule, LookupTableModule],
  providers: [CompanyService],
  controllers: [CompanyController]
})
export class CompanyModule {}
