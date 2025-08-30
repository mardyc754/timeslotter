import { ExternalApiModule } from '@/external-api/external-api.module';
import { Module } from '@nestjs/common';

import { CompanyModule } from './company/company.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [ExternalApiModule, CompanyModule, PrismaModule]
})
export class TenancyModule {}
