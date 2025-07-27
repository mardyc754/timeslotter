import { QueryClient, dehydrate, skipToken } from '@tanstack/react-query';
import { Company } from '@timeslotter/validation-schemas/api/company';

import { company } from '@/constants/queryKeys';

import { getCompanyById, getCompanyByTenantId } from '@/api/company';
import { ssrRequestHandler } from '@/api/core/ssrRequestHandler';

import { getCurrentUserSsr } from './user';

export const prefetchCompanyData = async (
  initialCompanyData: Company | null
) => {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: company.find(initialCompanyData?.subdomain),
    initialData: initialCompanyData,
    queryFn: initialCompanyData?.subdomain
      ? async () => {
          const requestHandler = await ssrRequestHandler({
            'x-tenant-id': initialCompanyData.subdomain
          });
          return requestHandler.handle(getCompanyByTenantId());
        }
      : skipToken
  });

  return {
    dehydratedState: dehydrate(queryClient)
  };
};

export async function getCompanyByIdSsr(companyId: Company['id']) {
  const requestHandler = await ssrRequestHandler();

  return await requestHandler.handle(getCompanyById(companyId));
}

export async function getCurrentUserAndCompanySsr() {
  const userData = await getCurrentUserSsr();
  if (
    Object.keys(userData).length === 0 ||
    !('company' in userData) ||
    !userData.company
  ) {
    return {
      userData,
      companyData: null
    };
  }

  const companyData = await getCompanyByIdSsr(userData.company.id);

  return {
    userData,
    companyData
  };
}
