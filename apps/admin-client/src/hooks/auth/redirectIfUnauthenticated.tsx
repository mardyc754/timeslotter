import { redirect } from 'next/navigation';

import { getCurrentUserSsr } from '@/server/user';

import { isAdminUser } from '@/utils/userUtils';

export const redirectIfUnauthenticated = async () => {
  const userData = await getCurrentUserSsr();

  if (!isAdminUser(userData)) {
    return redirect('/sign-in');
  }
};
