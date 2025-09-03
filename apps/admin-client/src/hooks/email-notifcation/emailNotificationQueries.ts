import { skipToken, useQuery } from '@tanstack/react-query';
import type { Company } from '@timeslotter/validation-schemas/api/company';
import type { NotificationEvent } from '@timeslotter/validation-schemas/api/emailNotification';

import { emailNotificationEvent } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { getEmailNotificationConfigByCompanyAndEventId } from '@/api/emailNotification';

export const useEmailNotificationEvent = (
  companyId: Company['id'],
  notificationEventId: NotificationEvent['id'],
  enabled = false
) => {
  const query = useQuery({
    queryKey: emailNotificationEvent.find(companyId, notificationEventId),
    queryFn: companyId
      ? () =>
          clientRequestHandler().handle(
            getEmailNotificationConfigByCompanyAndEventId(
              companyId,
              notificationEventId
            )
          )
      : skipToken,
    // enabled: !!tenantId && !!notificationEventId
    enabled
  });

  return query;
};
