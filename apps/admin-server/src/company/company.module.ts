import { DatabaseModule } from '@/database/database.module';
import { LookupTableModule } from '@/skeleton-components/lookup-table/lookup-table.module';
import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { CompanyController } from './company.controller';
import { CompanyService } from './company.service';
import { ThemePaletteModule } from './theme-palette/theme-palette.module';

@Module({
  imports: [
    PrismaModule,
    DatabaseModule,
    LookupTableModule,
    ThemePaletteModule
  ],
  providers: [CompanyService],
  controllers: [CompanyController]
})
export class CompanyModule {}
