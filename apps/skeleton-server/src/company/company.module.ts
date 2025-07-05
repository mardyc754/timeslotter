import { AdminApiModule } from '@/admin-api/admin-api.module';
import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { CompanyController } from './company.controller';
import { CompanyService } from './company.service';

@Module({
  imports: [PrismaModule, AdminApiModule],
  providers: [CompanyService],
  exports: [CompanyService],
  controllers: [CompanyController]
})
export class CompanyModule {}
