import { skipToken, useQuery } from '@tanstack/react-query';

import { emailNotificationEvent } from '@/constants/queryKeys';

import { getEmailNotificationConfigByTenantAndEventId } from '@/api/emailNotification';

import { FullCompany } from '@/schemas/api/company';
import { NotificationEvent } from '@/schemas/api/emailNotification';

export const useEmailNotificationEvent = (
  tenantId: string,
  notificationEventId: NotificationEvent['id']
) => {
  const query = useQuery({
    queryKey: emailNotificationEvent.find(tenantId, notificationEventId),
    queryFn: tenantId
      ? () =>
          getEmailNotificationConfigByTenantAndEventId(
            tenantId,
            notificationEventId
          )
      : skipToken,
    enabled: !!tenantId && !!notificationEventId
  });

  return query;
};
