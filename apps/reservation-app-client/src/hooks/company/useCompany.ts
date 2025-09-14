import { useQuery } from '@tanstack/react-query';

import { company } from '@/constants/queryKeys';

import { getCurrentCompany } from '@/api/company';
import { clientRequestHandler } from '@/api/core/clientRequestHandler';

export const useCompany = () => {
  const query = useQuery({
    queryKey: company.current(),
    queryFn: () => clientRequestHandler().handle(getCurrentCompany())
  });

  return query;
};
