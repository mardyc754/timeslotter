import { Notifier } from '@/tenancy/notification/base/Notifier';
import { Logger } from '@nestjs/common';

import { NotificationEvent } from '../../events/notification.event';
import { SmsNotificationData, SmsPayloadSendData } from './types';

export abstract class SmsNotifier extends Notifier {
  constructor(logger: Logger) {
    super(logger);
  }

  protected sendSmsIfEnabled<T extends NotificationEvent>(
    callback: (payload: T) => Promise<SmsNotificationData | null>,
    payload: T,
    payloadSendData: SmsPayloadSendData
  ) {}
}
