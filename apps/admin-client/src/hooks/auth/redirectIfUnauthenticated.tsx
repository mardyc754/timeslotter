import { redirect } from 'next/navigation';

import { fetchUserData } from '@/server/prefetchUserData';

import { isAdminUser } from '@/utils/userUtils';

export const redirectIfUnauthenticated = async () => {
  const { userData } = await fetchUserData();

  if (!isAdminUser(userData)) {
    console.log(userData);
    return redirect('/sign-in');
  }
};
