import { HydrationBoundary } from '@tanstack/react-query';
import { Metadata } from 'next';

import { fetchCompanyData } from '@/server/prefetchCompanyData';

import { AdminSignUpForm } from '@/components/organisms/forms/AdminSignUpForm';

export const metadata: Metadata = {
  title: 'Sign up | Timeslotter Admin',
  description: 'Sign in to Timeslotter'
};

export default async function LoginPage() {
  const { dehydratedState } = await fetchCompanyData(1); // TODO: Hardcoded ID for now, make it dynamic

  return (
    <HydrationBoundary state={dehydratedState}>
      <div className="flex h-screen w-full items-center justify-center">
        <AdminSignUpForm />
      </div>
    </HydrationBoundary>
  );
}
