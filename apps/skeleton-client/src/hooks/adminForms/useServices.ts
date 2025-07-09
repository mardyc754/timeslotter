import { useQuery } from '@tanstack/react-query';

import { service } from '@/constants/queryKeys';

import { clientAPI } from '@/api/core/clientAPI';
import { getAllServices } from '@/api/services';

export function useServices() {
  const { data: services, isLoading } = useQuery({
    queryKey: service.all,
    queryFn: () => clientAPI().handleRequest(getAllServices())
  });

  return { services, isLoading };
}
