import { Metadata } from 'next';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { ServiceTable } from '@/components/organisms/tables/ServiceTable';

export const metadata: Metadata = {
  title: 'Change Services Data | Timeslotter',
  description: 'Change services data'
};

export default async function Services() {
  return (
    <WrapperWithHeading title="Services">
      <ServiceTable />
    </WrapperWithHeading>
  );
}
