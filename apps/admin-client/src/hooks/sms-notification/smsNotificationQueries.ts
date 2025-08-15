import { useQuery } from '@tanstack/react-query';
import type { NotificationEvent } from '@timeslotter/validation-schemas/api/emailNotification';

import { emailNotificationEvent } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { getSmsNotificationConfigByTenantAndEventId } from '@/api/smsNotification';

export const useSmsNotificationEvent = (
  tenantId: string,
  notificationEventId: NotificationEvent['id'],
  enabled = false
) => {
  const query = useQuery({
    queryKey: emailNotificationEvent.find(tenantId, notificationEventId),
    queryFn: () =>
      clientRequestHandler({
        'x-tenant-id': tenantId
      }).handle(
        getSmsNotificationConfigByTenantAndEventId(notificationEventId)
      ),
    enabled
  });

  return query;
};
