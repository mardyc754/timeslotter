import { useQuery } from '@tanstack/react-query';

import { emailNotificationEvent } from '@/constants/queryKeys';

import { getSmsNotificationConfigByCompanyAndEventId } from '@/api/smsNotification';

import { FullCompany } from '@/schemas/api/company';
import { NotificationEvent } from '@/schemas/api/emailNotification';

export const useSmsNotificationEvent = (
  companyId: FullCompany['id'],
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
