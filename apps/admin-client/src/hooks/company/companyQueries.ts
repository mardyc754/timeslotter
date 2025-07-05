import { skipToken, useQuery } from '@tanstack/react-query';

import { company } from '@/constants/queryKeys';

import { getCompanyById } from '@/api/company';

import { FullCompany } from '@/schemas/api/company';

export const useCompany = (id: FullCompany['id'] | undefined) => {
  const query = useQuery({
    queryKey: company.find(id),
    queryFn: id ? () => getCompanyById(id) : skipToken,
    enabled: !!id // Only run the query if id is defined
  });

  return query;
};
