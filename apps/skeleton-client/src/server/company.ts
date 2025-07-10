import type { QueryClient } from '@tanstack/react-query';

import { company } from '@/constants/queryKeys';

import { getCurrentCompany } from '@/api/company';
import { ssrRequestHandler } from '@/api/core/ssrRequestHandler';

export const prefetchCompanyQuery = async (queryClient: QueryClient) => {
  await queryClient.prefetchQuery({
    queryKey: company.current(),
    queryFn: async () => {
      const requestHandler = await ssrRequestHandler();
      const res = await requestHandler.handle(getCurrentCompany());

      return res;
    }
  });
};

export const fetchCompanyQuery = async (queryClient: QueryClient) => {
  const companyData = await queryClient.fetchQuery({
    queryKey: company.current(),
    queryFn: async () => {
      const requestHandler = await ssrRequestHandler();
      const res = await requestHandler.handle(getCurrentCompany());

      return res;
    }
  });

  return companyData;
};
