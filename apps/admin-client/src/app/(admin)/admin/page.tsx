import { HydrationBoundary } from '@tanstack/react-query';
import { redirect } from 'next/navigation';

import { prefetchCompanyData } from '@/server/company';
import { getCurrentUserSsr } from '@/server/user';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { TodoList } from '@/components/organisms/lists/TodoList';

import { isAuthenticated } from '@/utils/userUtils';

export default async function AdminHome() {
  const userData = await getCurrentUserSsr();

  if (!isAuthenticated(userData)) {
    redirect('/sign-in');
  }

  const { dehydratedState } = await prefetchCompanyData(userData.company);

  return (
    <HydrationBoundary state={dehydratedState}>
      <WrapperWithHeading title="Home">
        <p>
          Welcome to the admin dashboard! Here you can manage your reservations,
          services and more.
        </p>
        <TodoList companyData={userData.company} />
      </WrapperWithHeading>
    </HydrationBoundary>
  );
}
