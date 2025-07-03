import { HydrationBoundary } from '@tanstack/react-query';
import { redirect } from 'next/navigation';

import { fetchCompanyData } from '@/server/prefetchCompanyData';
import { fetchUserData } from '@/server/prefetchUserData';

import { redirectIfUnauthenticated } from '@/hooks/auth/redirectIfUnauthenticated';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { TodoList } from '@/components/organisms/lists/TodoList';

import { isAdminUser } from '@/utils/userUtils';

export default async function Home() {
  const { userData, dehydratedState } = await fetchUserData();

  if (!isAdminUser(userData)) {
    return redirect('/sign-in');
  }

  // const state = await fetchCompanyData(userData.id); // TODO: Hardcoded ID for now, make it dynamic

  await redirectIfUnauthenticated();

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
