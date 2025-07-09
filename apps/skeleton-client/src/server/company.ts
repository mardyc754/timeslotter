import type { QueryClient } from '@tanstack/react-query';

import { company } from '@/constants/queryKeys';

import { getCurrentCompany } from '@/api/company';
import { ssrApi } from '@/api/core/ssrAPI';

export const prefetchCompanyQuery = async (queryClient: QueryClient) => {
  await queryClient.prefetchQuery({
    queryKey: company.current(),
    queryFn: async () => {
      const api = await ssrApi();
      const res = await api.handleRequest(getCurrentCompany());

      return res;
    }
  });
};

export const fetchCompanyQuery = async (queryClient: QueryClient) => {
  const companyData = await queryClient.fetchQuery({
    queryKey: company.current(),
    queryFn: async () => {
      const api = await ssrApi();
      const res = await api.handleRequest(getCurrentCompany());

      return res;
    }
  });

  return companyData;
};
