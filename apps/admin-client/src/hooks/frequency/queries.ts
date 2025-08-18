import { skipToken, useQuery } from '@tanstack/react-query';

import { frequency } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { getAllFrequencies } from '@/api/frequencies';

import { useAuth } from '../auth/useAuth';

export function useFrequencies() {
  const { currentUser } = useAuth();
  const tenantId = currentUser?.company?.subdomain;

  const { data: frequencies, isLoading } = useQuery({
    queryKey: frequency.tenant(tenantId),
    queryFn: tenantId
      ? () =>
          clientRequestHandler({
            'x-tenant-id': tenantId
          }).handle(getAllFrequencies())
      : skipToken
  });

  return { frequencies, isLoading };
}
