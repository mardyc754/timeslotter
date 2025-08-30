import { PrismaModule } from '@/prisma/prisma.module';
import { Module } from '@nestjs/common';

import { EmailServerConfigController } from './email-server-config.controller';
import { EmailServerConfigService } from './email-server-config.service';

@Module({
  imports: [PrismaModule],
  controllers: [EmailServerConfigController],
  providers: [EmailServerConfigService],
  exports: [EmailServerConfigService]
})
export class EmailServerConfigModule {}
