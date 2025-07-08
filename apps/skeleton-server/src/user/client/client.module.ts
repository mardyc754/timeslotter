import { TenantModule } from '@/tenant/tenant.module';
import { Module } from '@nestjs/common';

import { ClientController } from './client.controller';
import { ClientService } from './client.service';

@Module({
  imports: [TenantModule],
  controllers: [ClientController],
  providers: [ClientService],
  exports: [ClientService]
})
export class ClientModule {}
