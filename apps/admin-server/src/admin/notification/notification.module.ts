import { Module } from '@nestjs/common';

import { EmailNotificationModule } from './email-notification/email-notification.module';
import { EmailServerConfigModule } from './email-server-config/email-server-config.module';
import { NotificationEventModule } from './notification-event/notification-event.module';
import { SmsGatewayConfigModule } from './sms-gateway-config/sms-gateway-config.module';
import { SmsNotificationModule } from './sms-notification/sms-notification.module';

@Module({
  imports: [
    EmailServerConfigModule,
    SmsGatewayConfigModule,
    EmailNotificationModule,
    SmsNotificationModule,
    NotificationEventModule
  ],
  exports: [EmailServerConfigModule, SmsGatewayConfigModule]
})
export class NotificationModule {}
