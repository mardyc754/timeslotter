import { EmailModule } from '@/email/email.module';
import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { VisitPartController } from './visit-part.controller';
import { VisitPartService } from './visit-part.service';

@Module({
  imports: [PrismaModule, EmailModule],
  providers: [VisitPartService],
  controllers: [VisitPartController]
})
export class VisitPartModule {}
