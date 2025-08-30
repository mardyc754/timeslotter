import type { Metadata } from 'next';

import { LoginForm } from '@/components/organisms/forms/LoginForm';
import { SignInWithGoogleButton } from '@/components/organisms/forms/SignInWithGoogleButton';

import type { PagePropsWithSubdomain } from '@/types/general';

export const metadata: Metadata = {
  title: 'Sign in | Reservation App',
  description: 'Professional services'
};

const SignInPage = async ({ params }: PagePropsWithSubdomain) => {
  const { subdomain } = await params;

  return (
    <>
      <LoginForm redirectOnSuccessTo={`/s/${subdomain}`} />
      <div className="flex flex-col items-center justify-center space-y-6">
        <p>Or</p>
        <SignInWithGoogleButton subdomain={subdomain} />
      </div>
    </>
  );
};

export default SignInPage;
