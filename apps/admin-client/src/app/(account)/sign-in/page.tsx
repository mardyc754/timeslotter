import { Metadata } from 'next';

import { AdminSignInForm } from '@/components/organisms/forms/AdminSignInForm';

export const metadata: Metadata = {
  title: 'Sign in | Timeslotter Admin',
  description: 'Sign in to Timeslotter'
};

export default async function LoginPage() {
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <AdminSignInForm />
    </div>
  );
}
