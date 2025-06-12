import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';

import { getServerSideUserData } from '@/server/app-router/prefetchUserData';

import { LoginForm } from '@/components/organisms/forms/LoginForm';
import { SignInWithGoogleButton } from '@/components/organisms/forms/SignInWithGoogleButton';

export const metadata: Metadata = {
  title: 'Sign in | Reservation App',
  description: 'Professional cleaning services'
};

const SignInPage = async () => {
  const { dehydratedState } = await getServerSideUserData();

  return (
    <HydrationBoundary state={dehydratedState}>
      <LoginForm redirectOnSuccessTo={'/'} />
      <div className="flex flex-col items-center justify-center space-y-6">
        <p>Or</p>
        <SignInWithGoogleButton />
      </div>
    </HydrationBoundary>
  );
};

export default SignInPage;
