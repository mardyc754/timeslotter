import { QueryClient, dehydrate, skipToken } from '@tanstack/react-query';
import { headers } from 'next/headers';

import { company } from '@/constants/queryKeys';

import { getCompanyById, getCompanyByTenantId } from '@/api/company';

import { Company } from '@/schemas/api/company';

import { getCurrentUserSsr } from './user';

export const prefetchCompanyData = async (
  initialCompanyData: Company | null
) => {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: company.find(initialCompanyData?.subdomain),
    initialData: initialCompanyData,
    queryFn: initialCompanyData?.subdomain
      ? async () =>
          await getCompanyByTenantId(initialCompanyData.subdomain, {
            Cookie: (await headers()).get('cookie') ?? '',
            'x-is-ssr': 'true' // Custom header to indicate SSR request
          })
      : skipToken
  });

  return {
    dehydratedState: dehydrate(queryClient)
  };
};

export async function getCompanyByIdSsr(companyId: Company['id']) {
  return await getCompanyById(companyId, {
    Cookie: (await headers()).get('cookie') ?? '',
    'x-is-ssr': 'true' // Custom header to indicate SSR request
  });
}

export async function getCurrentUserAndCompanySsr() {
  const userData = await getCurrentUserSsr();
  if (Object.keys(userData).length === 0) {
    return {
      userData,
      companyData: null
      // companyData: null
    };
  }
  if (!('company' in userData) || !userData.company) {
    throw new Error('User does not belong to any company');

    // return {
    //   userData,
    //   companyData: null
    // };
  }

  const companyData = await getCompanyByIdSsr(userData.company.id);

  return {
    userData,
    companyData
  };
}
