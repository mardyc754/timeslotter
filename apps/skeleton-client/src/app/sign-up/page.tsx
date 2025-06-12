import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';

import { getServerSideUserData } from '@/server/app-router/prefetchUserData';

import { RegistrationForm } from '@/components/organisms/forms/RegistrationForm';
import { SignInWithGoogleButton } from '@/components/organisms/forms/SignInWithGoogleButton';

export const metadata: Metadata = {
  title: 'Sign up | Reservation App',
  description: 'Professional cleaning services'
};

const SignUpPage = async () => {
  const { dehydratedState } = await getServerSideUserData();

  return (
    <HydrationBoundary state={dehydratedState}>
      <RegistrationForm redirectOnSuccessTo={'/'} />
      <div className="flex flex-col items-center justify-center space-y-6">
        <p>Or</p>
        <SignInWithGoogleButton label="'Sign up with Google" />
      </div>
    </HydrationBoundary>
  );
};

export default SignUpPage;
