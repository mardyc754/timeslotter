import { skipToken, useQuery } from '@tanstack/react-query';
import { NotificationEvent } from '@timeslotter/validation-schemas/api/emailNotification';

import { emailNotificationEvent } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { getEmailNotificationConfigByTenantAndEventId } from '@/api/emailNotification';

export const useEmailNotificationEvent = (
  tenantId: string,
  notificationEventId: NotificationEvent['id']
) => {
  const query = useQuery({
    queryKey: emailNotificationEvent.find(tenantId, notificationEventId),
    queryFn: tenantId
      ? () =>
          clientRequestHandler({
            'x-tenant-id': tenantId
          }).handle(
            getEmailNotificationConfigByTenantAndEventId(notificationEventId)
          )
      : skipToken,
    enabled: !!tenantId && !!notificationEventId
  });

  return query;
};
