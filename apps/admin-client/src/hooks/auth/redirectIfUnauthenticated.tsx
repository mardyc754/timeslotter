import { redirect } from 'next/navigation';

import { getCurrentUserSsr } from '@/server/user';

import { isAuthenticated } from '@/utils/userUtils';

export const redirectIfUnauthenticated = async () => {
  const userData = await getCurrentUserSsr();

  if (!isAuthenticated(userData)) {
    return redirect('/sign-in');
  }
};
