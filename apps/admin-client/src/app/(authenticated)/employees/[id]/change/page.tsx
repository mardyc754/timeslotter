import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { prefetchEmployeeDataForPage } from '@/server/prefetchEmployeeData';

import { redirectIfUnauthenticated } from '@/hooks/auth/redirectIfUnauthenticated';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { ChangeEmployeeDataForm } from '@/components/organisms/forms/ChangeEmployeeDataForm';

import type { PageProps } from '@/types/general';

export const metadata: Metadata = {
  title: 'Change Employee Data | Clean and Tidy',
  description: 'Professional cleaning services'
};

export default async function ChangeEmployeeDataPage({
  params
}: PageProps<{ id: string }>) {
  if (!params) {
    return notFound();
  }

  await redirectIfUnauthenticated();

  const { employeeData, dehydratedState } = await prefetchEmployeeDataForPage(
    (await params).id
  );

  if (!employeeData) {
    return notFound();
  }

  // if (!isAdminUser(userData)) {
  //   return redirect('/sign-in');
  // }

  return (
    <HydrationBoundary state={dehydratedState}>
      <WrapperWithHeading title="Change Employee Data">
        {employeeData && <ChangeEmployeeDataForm employeeData={employeeData} />}
      </WrapperWithHeading>
    </HydrationBoundary>
  );
}
