import { Metadata } from 'next';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { ServiceTable } from '@/components/organisms/tables';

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
