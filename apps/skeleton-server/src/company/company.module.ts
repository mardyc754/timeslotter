import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { CompanyController } from './company.controller';
import { CompanyService } from './company.service';

@Module({
  imports: [PrismaModule],
  providers: [CompanyService],
  controllers: [CompanyController]
})
export class CompanyModule {}
