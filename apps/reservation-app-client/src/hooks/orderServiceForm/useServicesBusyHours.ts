import { useQuery } from '@tanstack/react-query';

import { service } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { getServicesBusyHours } from '@/api/services';
import type { ServiceBusyHoursQueryOptions } from '@/api/types';

// TODO: Maybe it can be connected with the useServiceDetailsForm hook?
export function useServicesBusyHours(options: ServiceBusyHoursQueryOptions) {
  const { data: busyHoursData, isSuccess } = useQuery({
    queryKey: service.workingHours(options),
    queryFn: () => clientRequestHandler().handle(getServicesBusyHours(options))
    // enabled: options?.from !== undefined || options?.to !== undefined
  });

  return { busyHoursData, isSuccess };
}
