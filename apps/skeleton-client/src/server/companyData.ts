import { QueryClient, dehydrate } from '@tanstack/react-query';
import { headers } from 'next/headers';

import { company } from '@/constants/queryKeys';

import { getCompanyById } from '@/api/company';

import type { Company } from '@/schemas/api/company';

export const prefetchCompanyQuery = async (
  queryClient: QueryClient,
  companyId: Company['id']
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
  companyId: Company['id']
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

export const fetchCompanyData = async (
  companyId: Company['id'],
  queryClient?: QueryClient
) => {
  const client = queryClient ?? new QueryClient();

  const companyData = await fetchCompanyQuery(client, companyId);

  return {
    dehydratedState: dehydrate(client),
    companyData
  };
};

export const prefetchCompanyData = async (companyId: Company['id']) => {
  const queryClient = new QueryClient();

  const companyData = await prefetchCompanyQuery(queryClient, companyId);

  return {
    dehydratedState: dehydrate(queryClient),
    companyData
  };
};
