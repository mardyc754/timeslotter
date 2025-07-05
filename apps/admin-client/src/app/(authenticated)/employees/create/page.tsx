import type { Metadata } from 'next';

import { redirectIfUnauthenticated } from '@/hooks/auth/redirectIfUnauthenticated';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { CreateEmployeeForm } from '@/components/organisms/forms/CreateEmployeeForm';

export const metadata: Metadata = {
  title: 'Create Employee | Clean and Tidy',
  description: 'Professional cleaning services'
};

const CreateEmployeePage = async () => {
  await redirectIfUnauthenticated();

  return (
    <WrapperWithHeading title="Create Employee">
      <CreateEmployeeForm />
    </WrapperWithHeading>
  );
};

export default CreateEmployeePage;
