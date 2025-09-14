import { useQuery } from '@tanstack/react-query';
import type { Company } from '@timeslotter/validation-schemas/api/company';
import type { NotificationEvent } from '@timeslotter/validation-schemas/api/emailNotification';

import { smsNotificationEvent } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { getSmsNotificationConfigByCompanyAndEventId } from '@/api/smsNotification';

export const useSmsNotificationEvent = (
  companyId: Company['id'],
  notificationEventId: NotificationEvent['id'],
  enabled = false
) => {
  const query = useQuery({
    queryKey: smsNotificationEvent.find(companyId, notificationEventId),
    queryFn: () =>
      clientRequestHandler().handle(
        getSmsNotificationConfigByCompanyAndEventId(
          companyId,
          notificationEventId
        )
      ),
    enabled
  });

  return query;
};
