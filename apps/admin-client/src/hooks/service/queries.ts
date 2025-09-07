import { skipToken, useQuery } from '@tanstack/react-query';

import { service } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { getAllServices } from '@/api/services';

import { useAuth } from '../auth/useAuth';

export function useServices() {
  const { currentUser } = useAuth();
  const tenantId = currentUser?.company?.subdomain ?? null;

  const { data: services, isLoading } = useQuery({
    // eslint-disable-next-line @tanstack/query/exhaustive-deps
    queryKey: service.all(tenantId),
    queryFn: tenantId
      ? () =>
          clientRequestHandler({
            'x-tenant-id': tenantId
          }).handle(getAllServices())
      : skipToken
  });

  return { services, isLoading };
}
