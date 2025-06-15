import { CompanyModule } from '@/company/company.module';
import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { VisitController } from './visit.controller';
import { VisitService } from './visit.service';

@Module({
  imports: [PrismaModule, CompanyModule],
  providers: [VisitService],
  controllers: [VisitController]
})
export class VisitModule {}
