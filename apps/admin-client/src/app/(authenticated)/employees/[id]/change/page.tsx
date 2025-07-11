import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';

import { prefetchEmployeeDataForPage } from '@/server/prefetchEmployeeData';
import { getCurrentUserSsr } from '@/server/user';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { ChangeEmployeeDataForm } from '@/components/organisms/forms/ChangeEmployeeDataForm';

import { isAuthenticated } from '@/utils/userUtils';

import type { PageProps } from '@/types/general';

export const metadata: Metadata = {
  title: 'Change Employee Data | Timeslotter',
  description: 'Professional services'
};

export default async function ChangeEmployeeDataPage({
  params
}: PageProps<{ id: string }>) {
  if (!params) {
    return notFound();
  }

  const userData = await getCurrentUserSsr();

  if (!isAuthenticated(userData)) {
    return redirect('/sign-in');
  }

  const tenantId = userData?.company?.subdomain;

  if (!tenantId) {
    return redirect('/');
  }

  const { employeeData, dehydratedState } = await prefetchEmployeeDataForPage(
    tenantId,
    (await params).id
  );

  if (!employeeData) {
    return notFound();
  }

  return (
    <HydrationBoundary state={dehydratedState}>
      <WrapperWithHeading title="Change Employee Data">
        {employeeData && <ChangeEmployeeDataForm employeeData={employeeData} />}
      </WrapperWithHeading>
    </HydrationBoundary>
  );
}
