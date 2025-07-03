import { QueryClient, dehydrate } from '@tanstack/react-query';
import { headers } from 'next/headers';

import { company } from '@/constants/queryKeys';

import { getCompanyById } from '@/api/company';

import { FullCompany } from '@/schemas/api/company';

export const prefetchCompanyQuery = async (
  queryClient: QueryClient,
  companyId: FullCompany['id']
) => {
  const companyData = await queryClient.prefetchQuery({
    queryKey: company.find(companyId),
    queryFn: async () => {
      const res = await getCompanyById(companyId, {
        Cookie: (await headers()).get('cookie')
      });

      return res;
    }
  });
  return companyData;
};

export const fetchCompanyQuery = async (
  queryClient: QueryClient,
  companyId: FullCompany['id']
) => {
  const companyData = await queryClient.fetchQuery({
    queryKey: company.find(companyId),
    queryFn: async () => {
      const res = await getCompanyById(companyId, {
        Cookie: (await headers()).get('cookie')
      });

      return res;
    }
  });

  return companyData;
};

export const fetchCompanyData = async (companyId: FullCompany['id']) => {
  const queryClient = new QueryClient();

  const companyData = await fetchCompanyQuery(queryClient, companyId);

  return {
    dehydratedState: dehydrate(queryClient),
    companyData
  };
};

export const prefetchCompanyData = async (companyId: FullCompany['id']) => {
  const queryClient = new QueryClient();

  const companyData = await prefetchCompanyQuery(queryClient, companyId);

  return {
    dehydratedState: dehydrate(queryClient),
    companyData
  };
};
