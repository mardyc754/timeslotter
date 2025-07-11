import { Metadata } from 'next';
import { redirect } from 'next/navigation';

import { getCurrentUserSsr } from '@/server/user';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { ServiceTable } from '@/components/organisms/tables/ServiceTable';

import { isAuthenticated } from '@/utils/userUtils';

export const metadata: Metadata = {
  title: 'Change Services Data | Timeslotter',
  description: 'Change services data'
};

export default async function Services() {
  const userData = await getCurrentUserSsr();

  if (!isAuthenticated(userData)) {
    redirect('/sign-in');
  }

  return (
    <WrapperWithHeading title="Services">
      <ServiceTable />
    </WrapperWithHeading>
  );
}
