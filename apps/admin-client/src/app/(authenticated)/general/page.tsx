import { HydrationBoundary } from '@tanstack/react-query';
import { Metadata } from 'next';
import { redirect } from 'next/navigation';

import { fetchUserData } from '@/server/prefetchUserData';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { ChangeCompanyDataForm } from '@/components/organisms/forms/ChangeCompanyDataForm';
import { CreateCompanyDataForm } from '@/components/organisms/forms/CreateCompanyDataForm';

import { isAdminUser } from '@/utils/userUtils';

export const metadata: Metadata = {
  title: 'Change General Data | Timeslotter',
  description: 'Change general data'
};

export default async function GeneralInfo() {
  const { dehydratedState, userData } = await fetchUserData();

  if (!isAdminUser(userData)) {
    return redirect('/sign-in');
  }

  return (
    <HydrationBoundary state={dehydratedState}>
      <WrapperWithHeading title="General Info">
        {userData?.company ? (
          <ChangeCompanyDataForm companyData={userData?.company} />
        ) : (
          <CreateCompanyDataForm />
        )}
      </WrapperWithHeading>
    </HydrationBoundary>
  );
}
