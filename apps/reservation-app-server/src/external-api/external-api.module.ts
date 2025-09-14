import { Module } from '@nestjs/common';

import { AdminApiModule } from './admin-api/admin-api.module';

@Module({
  imports: [AdminApiModule],
  exports: [AdminApiModule]
})
export class ExternalApiModule {}
