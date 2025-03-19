import { useQuery } from '@tanstack/react-query';

import { notificationEvent } from '@/constants/queryKeys';

import { getAllNotificationEvents } from '@/api/notificationEvent';

export const useNotificationEvents = () => {
  const query = useQuery({
    queryKey: notificationEvent.all,
    queryFn: () => getAllNotificationEvents()
  });

  return query;
};
