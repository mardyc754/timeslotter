import { Module } from '@nestjs/common';

import { ManagerService } from './manager.service';

@Module({
  providers: [ManagerService],
  controllers: []
})
export class ManagerModule {}
