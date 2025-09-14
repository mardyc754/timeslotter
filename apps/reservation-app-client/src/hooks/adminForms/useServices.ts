import { useQuery } from '@tanstack/react-query';

import { service } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { getAllServices } from '@/api/services';

export function useServices() {
  const { data: services, isLoading } = useQuery({
    queryKey: service.all,
    queryFn: () => clientRequestHandler().handle(getAllServices())
  });

  return { services, isLoading };
}
