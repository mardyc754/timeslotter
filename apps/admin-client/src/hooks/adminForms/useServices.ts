import { skipToken, useQuery } from '@tanstack/react-query';

import { service } from '@/constants/queryKeys';

import { getAllServices } from '@/api/services';

import { useAuth } from '../auth/useAuth';

export function useServices() {
  const { currentUser } = useAuth();
  const tenantId = currentUser?.company?.subdomain;

  const { data: services, isLoading } = useQuery({
    queryKey: service.all,
    queryFn: tenantId ? () => getAllServices(tenantId) : skipToken
  });

  return { services, isLoading };
}
