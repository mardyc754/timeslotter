import type { Metadata } from 'next';

import { RegistrationForm } from '@/components/organisms/forms/RegistrationForm';
import { SignInWithGoogleButton } from '@/components/organisms/forms/SignInWithGoogleButton';

import type { PagePropsWithSubdomain } from '@/types/general';

export const metadata: Metadata = {
  title: 'Sign up | Reservation App',
  description: 'Professional services'
};

const SignUpPage = async ({ params }: PagePropsWithSubdomain) => {
  const { subdomain } = await params;

  return (
    <>
      <RegistrationForm redirectOnSuccessTo={`/s/${subdomain}`} />
      <div className="flex flex-col items-center justify-center space-y-6">
        <p>Or</p>
        <SignInWithGoogleButton
          label="Sign up with Google"
          subdomain={subdomain}
        />
      </div>
    </>
  );
};

export default SignUpPage;
