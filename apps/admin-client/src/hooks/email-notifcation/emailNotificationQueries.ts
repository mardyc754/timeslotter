import { useQuery } from '@tanstack/react-query';

import { emailNotificationEvent } from '@/constants/queryKeys';

import { getEmailNotificationConfigByCompanyAndEventId } from '@/api/emailNotification';

import { FullCompany } from '@/schemas/api/company';
import { NotificationEvent } from '@/schemas/api/emailNotification';

export const useEmailNotificationEvent = (
  companyId: FullCompany['id'],
  notificationEventId: NotificationEvent['id']
) => {
  const query = useQuery({
    queryKey: emailNotificationEvent.find(companyId, notificationEventId),
    queryFn: () =>
      getEmailNotificationConfigByCompanyAndEventId(
        companyId,
        notificationEventId
      )
  });

  return query;
};
