import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { EmailServerConfigController } from './email-server-config.controller';
import { EmailServerConfigService } from './email-server-config.service';

@Module({
  imports: [PrismaModule],
  controllers: [EmailServerConfigController],
  providers: [EmailServerConfigService],
  exports: [EmailServerConfigService]
})
export class EmailServerConfigModule {}
