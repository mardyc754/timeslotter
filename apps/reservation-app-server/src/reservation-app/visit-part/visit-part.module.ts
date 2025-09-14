import { CompanyModule } from '@/tenancy/company/company.module';
import { PrismaModule } from '@/tenancy/prisma/prisma.module';
import { Module } from '@nestjs/common';

import { VisitPartController } from './visit-part.controller';
import { VisitPartService } from './visit-part.service';

@Module({
  imports: [CompanyModule, PrismaModule],
  providers: [VisitPartService],
  controllers: [VisitPartController]
})
export class VisitPartModule {}
