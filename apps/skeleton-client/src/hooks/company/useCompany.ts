import { useQuery } from '@tanstack/react-query';

import { company } from '@/constants/queryKeys';

import { getCurrentCompany } from '@/api/company';
import { clientAPI } from '@/api/core/clientAPI';

export const useCompany = () => {
  const query = useQuery({
    queryKey: company.current(),
    queryFn: () => clientAPI().handleRequest(getCurrentCompany())
  });

  return query;
};
