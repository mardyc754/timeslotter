import { Metadata } from 'next';

import { AdminSignUpForm } from '@/components/organisms/forms/AdminSignUpForm';

export const metadata: Metadata = {
  title: 'Sign up | Timeslotter Admin',
  description: 'Sign in to Timeslotter'
};

export default async function LoginPage() {
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <AdminSignUpForm />
    </div>
  );
}
