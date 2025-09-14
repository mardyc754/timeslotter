import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';

import { AdminApiService } from './admin-api.service';

@Module({
  imports: [HttpModule],
  exports: [AdminApiService],
  providers: [AdminApiService]
})
export class AdminApiModule {}
