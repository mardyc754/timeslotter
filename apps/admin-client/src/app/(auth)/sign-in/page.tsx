import type { Metadata } from 'next';

import { AdminSignInForm } from '@/components/organisms/forms/AdminSignInForm';

export const metadata: Metadata = {
  title: 'Sign in | Timeslotter Admin',
  description: 'Sign in to Timeslotter'
};

export default function LoginPage() {
  return <AdminSignInForm />;
}
