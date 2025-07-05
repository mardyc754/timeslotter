import { useQuery } from '@tanstack/react-query';

import { company } from '@/constants/queryKeys';

import { getCurrentCompany } from '@/api/company';

export const useCompany = () => {
  const query = useQuery({
    queryKey: company.current(),
    queryFn: () => getCurrentCompany()
  });

  return query;
};
