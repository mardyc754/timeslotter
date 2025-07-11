import type { Metadata } from 'next';

import { LoginForm } from '@/components/organisms/forms/LoginForm';
import { SignInWithGoogleButton } from '@/components/organisms/forms/SignInWithGoogleButton';

export const metadata: Metadata = {
  title: 'Sign in | Reservation App',
  description: 'Professional services'
};

const SignInPage = () => {
  return (
    <>
      <LoginForm redirectOnSuccessTo={'/'} />
      <div className="flex flex-col items-center justify-center space-y-6">
        <p>Or</p>
        <SignInWithGoogleButton />
      </div>
    </>
  );
};

export default SignInPage;
