import { useQuery } from '@tanstack/react-query';

import { company } from '@/constants/queryKeys';

import { getCompanyById } from '@/api/company';

import { Company } from '@/schemas/forms/company';

export const useCompany = (id: Company['id']) => {
  const query = useQuery({
    queryKey: company.find(id),
    queryFn: () => getCompanyById(id)
  });

  return query;
};
