import { CompanyModule } from '@/company/company.module';
import { Module } from '@nestjs/common';

import { DatabaseInfoInterceptor } from './database-info.interceptor';

@Module({
  imports: [CompanyModule],
  providers: [DatabaseInfoInterceptor],
  exports: [DatabaseInfoInterceptor]
})
export class DatabaseInfoModule {}
