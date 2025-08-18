import { Metadata } from 'next';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { ServiceExtraRequirementsTable } from '@/components/organisms/tables/ServiceExtraRequirementsTable';

export const metadata: Metadata = {
  title: 'Change Service Extra Requirements Data | Timeslotter',
  description: 'Change service extra requirements data'
};

export default async function ServiceExtraRequirements() {
  return (
    <WrapperWithHeading title="Service Extra Requirements">
      <ServiceExtraRequirementsTable />
    </WrapperWithHeading>
  );
}
