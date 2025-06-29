import { Module } from '@nestjs/common';

import { ApiModule } from '../api/api.module';
import { VisitPartController } from './visit-part.controller';
import { VisitPartService } from './visit-part.service';

@Module({
  imports: [ApiModule],
  providers: [VisitPartService],
  controllers: [VisitPartController]
})
export class VisitPartModule {}
