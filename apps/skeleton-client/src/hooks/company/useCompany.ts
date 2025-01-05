import { useQuery } from '@tanstack/react-query';

import { company } from '@/constants/queryKeys';

import { getCompanyById } from '@/api/company';

import type { Company } from '@/schemas/api/company';

export const useCompany = (id: Company['id']) => {
  const query = useQuery({
    queryKey: company.find(id),
    queryFn: () => getCompanyById(id)
  });

  return query;
};
