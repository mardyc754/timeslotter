import { useQuery } from '@tanstack/react-query';

import { emailNotificationEvent } from '@/constants/queryKeys';

import { getSmsNotificationConfigByTenantAndEventId } from '@/api/smsNotification';

import { FullCompany } from '@/schemas/api/company';
import { NotificationEvent } from '@/schemas/api/emailNotification';

export const useSmsNotificationEvent = (
  tenantId: string,
  notificationEventId: NotificationEvent['id']
) => {
  const query = useQuery({
    queryKey: emailNotificationEvent.find(tenantId, notificationEventId),
    queryFn: () =>
      getSmsNotificationConfigByTenantAndEventId(tenantId, notificationEventId)
  });

  return query;
};
