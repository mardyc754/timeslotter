import { CompanyModule } from '@/tenancy/company/company.module';
import { PrismaModule } from '@/tenancy/prisma/prisma.module';
import { Module } from '@nestjs/common';

import { VisitController } from './visit.controller';
import { VisitService } from './visit.service';

@Module({
  imports: [CompanyModule, PrismaModule],
  providers: [VisitService],
  controllers: [VisitController]
})
export class VisitModule {}
