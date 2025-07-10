import { notificationEventSchema } from '@/schemas/api/emailNotification';
import { basicError } from '@/schemas/common';

import { RequestMethod } from './core/constants';

export const getAllNotificationEvents = () => {
  return {
    path: `lookup-tables/notification-events`,
    method: RequestMethod.GET,
    successSchema: notificationEventSchema.array(),
    errorSchema: basicError
  };
};
