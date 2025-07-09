import { notificationEventSchema } from '@/schemas/api/emailNotification';
import { basicError } from '@/schemas/common';

import { handleFetchingData } from './handleFetchingData';

export const getAllNotificationEvents = async (
  tenantId: string,
  headers?: Record<string, string | null>
) => {
  return await handleFetchingData({
    path: `lookup-tables/notification-events`,
    method: 'get',
    successSchema: notificationEventSchema.array(),
    errorSchema: basicError,
    headers: {
      ...headers,
      'x-tenant-id': tenantId
    }
  });
};
