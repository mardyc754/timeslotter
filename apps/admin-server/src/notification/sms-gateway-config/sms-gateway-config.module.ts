import { Module } from '@nestjs/common';

import { PrismaModule } from '@/common/prisma.module';

import { SmsGatewayConfigController } from './sms-gateway-config.controller';
import { SmsGatewayConfigService } from './sms-gateway-config.service';

@Module({
  imports: [PrismaModule],
  controllers: [SmsGatewayConfigController],
  providers: [SmsGatewayConfigService],
  exports: [SmsGatewayConfigService]
})
export class SmsGatewayConfigModule {}
