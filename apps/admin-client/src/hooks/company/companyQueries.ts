import { useQuery } from '@tanstack/react-query';

import { company } from '@/constants/queryKeys';

import { getCompanyById } from '@/api/company';

import { FullCompany } from '@/schemas/api/company';

export const useCompany = (id: FullCompany['id'] | undefined) => {
  const query = useQuery({
    queryKey: company.find(id),
    queryFn: () => getCompanyById(id)
  });

  return query;
};
