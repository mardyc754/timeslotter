import { redirect } from 'next/navigation';

import { getCurrentUserSsr } from '@/server/user';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { TodoList } from '@/components/organisms/lists/TodoList';

import { isAdminUser } from '@/utils/userUtils';

export default async function Home() {
  const userData = await getCurrentUserSsr();

  if (!isAdminUser(userData)) {
    redirect('/sign-in');
  }

  return (
    <WrapperWithHeading title="Home">
      <p>
        Welcome to the admin dashboard! Here you can manage your reservations,
        services and more.
      </p>
      <TodoList companyData={userData.company} />
    </WrapperWithHeading>
  );
}
