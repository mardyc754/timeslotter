import { CompanyModule } from '@/company/company.module';
import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { VisitPartController } from './visit-part.controller';
import { VisitPartService } from './visit-part.service';

@Module({
  imports: [PrismaModule, CompanyModule],
  providers: [VisitPartService],
  controllers: [VisitPartController]
})
export class VisitPartModule {}
