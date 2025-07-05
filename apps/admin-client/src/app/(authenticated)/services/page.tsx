import { Metadata } from 'next';

import { redirectIfUnauthenticated } from '@/hooks/auth/redirectIfUnauthenticated';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { ServiceTable } from '@/components/organisms/tables';

export const metadata: Metadata = {
  title: 'Change Services Data | Timeslotter',
  description: 'Change services data'
};

export default async function Services() {
  await redirectIfUnauthenticated();
  return (
    <WrapperWithHeading title="Services">
      <ServiceTable />
    </WrapperWithHeading>
  );
}
