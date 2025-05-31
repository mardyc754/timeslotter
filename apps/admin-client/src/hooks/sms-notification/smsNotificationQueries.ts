import { useQuery } from '@tanstack/react-query';

import { emailNotificationEvent } from '@/constants/queryKeys';

import { getSmsNotificationConfigByCompanyAndEventId } from '@/api/smsNotification';

import { Company } from '@/schemas/api/company';
import { NotificationEvent } from '@/schemas/api/emailNotification';

export const useSmsNotificationEvent = (
  companyId: Company['id'],
  notificationEventId: NotificationEvent['id']
) => {
  const query = useQuery({
    queryKey: emailNotificationEvent.find(companyId, notificationEventId),
    queryFn: () =>
      getSmsNotificationConfigByCompanyAndEventId(
        companyId,
        notificationEventId
      )
  });

  return query;
};
