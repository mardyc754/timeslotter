import { Module } from '@nestjs/common';

import { ApiModule } from '../api/api.module';
import { LookupTableController } from './lookup-table.controller';
import { LookupTableService } from './lookup-table.service';

@Module({
  imports: [ApiModule],
  providers: [LookupTableService],
  exports: [LookupTableService],
  controllers: [LookupTableController]
})
export class LookupTableModule {}
