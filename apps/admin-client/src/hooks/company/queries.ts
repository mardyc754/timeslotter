import { skipToken, useQuery } from '@tanstack/react-query';
import type { FullCompany } from '@timeslotter/validation-schemas/api/company';

import { company } from '@/constants/queryKeys';

import { getCompanyByTenantId } from '@/api/company';
import { clientRequestHandler } from '@/api/core/clientRequestHandler';

export const useCompany = (tenantId: FullCompany['subdomain'] | undefined) => {
  const query = useQuery({
    queryKey: company.find(tenantId),
    queryFn: tenantId
      ? () =>
          clientRequestHandler({ 'x-tenant-id': tenantId }).handle(
            getCompanyByTenantId()
          )
      : skipToken,
    enabled: !!tenantId // Only run the query if id is defined
  });

  return query;
};
