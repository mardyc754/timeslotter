import { skipToken, useQuery } from '@tanstack/react-query';

import { serviceExtraRequirement } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { getAllServiceExtraRequirements } from '@/api/service-extra-requirements';

import { useAuth } from '../auth/useAuth';

export function useServiceExtraRequirements() {
  const { currentUser } = useAuth();
  const tenantId = currentUser?.company?.subdomain;

  const { data: servicesExtraRequirements, isLoading } = useQuery({
    queryKey: serviceExtraRequirement.all(tenantId ?? null),
    queryFn: tenantId
      ? () =>
          clientRequestHandler({
            'x-tenant-id': tenantId
          }).handle(getAllServiceExtraRequirements())
      : skipToken
  });

  return { servicesExtraRequirements, isLoading };
}
