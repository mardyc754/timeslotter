import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

import { fetchUserData } from '@/server/app-router/prefetchUserData';

import { Heading1 } from '@/components/atoms/typography/headings';
import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { CreateEmployeeForm } from '@/components/organisms/forms/CreateEmployeeForm';

import { isAdminUser } from '@/utils/userUtils';

export const metadata: Metadata = {
  title: 'Create Employee | Clean and Tidy',
  description: 'Professional cleaning services'
};

const CreateEmployeePage = async () => {
  const { userData, dehydratedState } = await fetchUserData();

  // if (!isAdminUser(userData)) {
  //   return redirect('/sign-in');
  // }

  return (
    <HydrationBoundary state={dehydratedState}>
      <WrapperWithHeading title="Create Employee">
        <CreateEmployeeForm />
      </WrapperWithHeading>
    </HydrationBoundary>
  );
};

export default CreateEmployeePage;
