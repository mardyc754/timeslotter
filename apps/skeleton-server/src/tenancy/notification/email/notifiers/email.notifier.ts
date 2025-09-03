import { Notifier } from '@/tenancy/notification/base/Notifier';
import { Logger } from '@nestjs/common';

import { NotificationEvent } from '../../events/notification.event';
import { EmailNotificationData, EmailPayloadSendData } from './types';

export abstract class EmailNotifier extends Notifier {
  constructor(logger: Logger) {
    super(logger);
  }

  protected sendEmailIfEnabled<T extends NotificationEvent>(
    callback: (payload: T) => Promise<EmailNotificationData | null>,
    payload: T,
    payloadSendData: EmailPayloadSendData
  ) {}
}
