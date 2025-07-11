import { Metadata } from 'next';

import { redirectIfUnauthenticated } from '@/hooks/auth/redirectIfUnauthenticated';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { EmployeeTable } from '@/components/organisms/tables/EmployeeTable';

export const metadata: Metadata = {
  title: 'Change Employees Data | Timeslotter',
  description: 'Change employees data'
};

export default async function Employees() {
  await redirectIfUnauthenticated();

  return (
    <WrapperWithHeading title="Employees">
      <EmployeeTable />
    </WrapperWithHeading>
  );
}
