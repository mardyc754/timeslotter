import { DynamicDbModule } from '@/dynamic-db/dynamic-db.module';
import { Module } from '@nestjs/common';

import { VisitPartController } from './visit-part.controller';
import { VisitPartService } from './visit-part.service';

@Module({
  imports: [DynamicDbModule],
  providers: [VisitPartService],
  controllers: [VisitPartController]
})
export class VisitPartModule {}
