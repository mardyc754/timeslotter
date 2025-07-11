import { HydrationBoundary } from '@tanstack/react-query';
import { redirect } from 'next/navigation';

import { prefetchCompanyData } from '@/server/company';
import { getCurrentUserSsr } from '@/server/user';

import { isAuthenticated } from '@/utils/userUtils';

export const AuthenticatedPageWrapper = async ({
  children
}: {
  children: React.ReactNode;
}) => {
  const userData = await getCurrentUserSsr();

  if (!isAuthenticated(userData)) {
    redirect('/sign-in');
  }

  const { dehydratedState } = await prefetchCompanyData(userData.company);

  return (
    <HydrationBoundary state={dehydratedState}>{children}</HydrationBoundary>
  );
};
