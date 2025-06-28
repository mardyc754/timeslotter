import { Module } from '@nestjs/common';

import { EmailServerConfigModule } from './email-server-config/email-server-config.module';
import { SmsGatewayConfigModule } from './sms-gateway-config/sms-gateway-config.module';

@Module({
  imports: [EmailServerConfigModule, SmsGatewayConfigModule],
  exports: [EmailServerConfigModule, SmsGatewayConfigModule]
})
export class NotificationModule {}
