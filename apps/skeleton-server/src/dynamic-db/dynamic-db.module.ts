import { Module } from '@nestjs/common';

import { DynamicDbService } from './dynamic-db.service';

@Module({
  providers: [DynamicDbService],
  exports: [DynamicDbService]
})
export class DynamicDbModule {}
