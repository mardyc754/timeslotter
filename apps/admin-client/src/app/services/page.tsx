import { Metadata } from 'next';

import { ServiceTable } from '@/components/organisms/tables';
import { WrapperWithHeading } from '@/components/wrappers/WrapperWithMainHeading';

export const metadata: Metadata = {
  title: 'Change Services Data | Timeslotter',
  description: 'Change services data'
};

export default function Services() {
  return (
    <WrapperWithHeading title="Services">
      <ServiceTable />
    </WrapperWithHeading>
  );
}
