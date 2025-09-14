import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { user as userQueryKey } from '@/constants/queryKeys';

import { getCurrentUser } from '@/api/auth';
import { clientRequestHandler } from '@/api/core/clientRequestHandler';

import type { AuthenticatedUser } from '@timeslotter/validation-schemas/api/auth';

import { isAuthenticated } from '@/utils/userUtils';

export const useAuth = (
  validationCallback?: (user: AuthenticatedUser) => boolean,
  redirectIfUnauthenticated = false
) => {
  const router = useRouter();
  const {
    data: user,
    isPending,
    error,
    isSuccess
  } = useQuery({
    queryKey: userQueryKey,
    queryFn: () => clientRequestHandler().handle(getCurrentUser())
  });

  const hasAccess =
    isAuthenticated(user) && (!validationCallback || validationCallback(user));

  const getUser = () => {
    return hasAccess ? user : null;
  };

  useEffect(() => {
    if (!isPending && !hasAccess && redirectIfUnauthenticated) {
      void router.push('/sign-in');
    }
  }, [user, isPending, router, redirectIfUnauthenticated, hasAccess]);

  return {
    currentUser: getUser(),
    error,
    isSuccess,
    isPending,
    hasAccess
  };
};
