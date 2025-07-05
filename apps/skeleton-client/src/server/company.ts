import type { QueryClient } from '@tanstack/react-query';
import { headers } from 'next/headers';

import { company } from '@/constants/queryKeys';

import { getCurrentCompany } from '@/api/company';

export const prefetchCompanyQuery = async (queryClient: QueryClient) => {
  await queryClient.prefetchQuery({
    queryKey: company.current(),
    queryFn: async () => {
      const res = await getCurrentCompany({
        Cookie: (await headers()).get('cookie'),
        'x-ssr-origin': (await headers()).get('host') ?? ''
      });

      return res;
    }
  });
};

export const fetchCompanyQuery = async (queryClient: QueryClient) => {
  const companyData = await queryClient.fetchQuery({
    queryKey: company.current(),
    queryFn: async () => {
      const res = await getCurrentCompany({
        Cookie: (await headers()).get('cookie'),
        'x-ssr-origin': (await headers()).get('host') ?? ''
      });

      return res;
    }
  });

  return companyData;
};

export const getCurrentCompanySsr = async () =>
  await getCurrentCompany({
    'x-ssr-origin': (await headers()).get('host') ?? ''
  });
