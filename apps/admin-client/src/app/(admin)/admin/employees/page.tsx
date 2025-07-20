import { Metadata } from 'next';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { EmployeeTable } from '@/components/organisms/tables/EmployeeTable';

export const metadata: Metadata = {
  title: 'Change Employees Data | Timeslotter',
  description: 'Change employees data'
};

export default async function Employees() {
  return (
    <WrapperWithHeading title="Employees">
      <EmployeeTable />
    </WrapperWithHeading>
  );
}
