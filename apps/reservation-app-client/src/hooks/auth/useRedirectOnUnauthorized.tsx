'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { useAuth } from '@/hooks/auth/useAuth';

import { useSubdomainBase } from '../routes/useSubdomain';

export const useRedirectOnUnauthorized = () => {
  const router = useRouter();
  const { basePath } = useSubdomainBase();

  const { currentUser, isPending } = useAuth();

  useEffect(() => {
    if (!isPending && !currentUser) {
      router.push(`${basePath}/sign-in`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser, isPending, router]);

  return {
    currentUser
  };
};
