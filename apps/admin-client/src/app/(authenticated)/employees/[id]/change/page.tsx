import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';

import {
  fetchEmployeeData,
  prefetchEmployeeDataForPage
} from '@/server/prefetchEmployeeData';
import { fetchUserData } from '@/server/prefetchUserData';

import { getAllEmployees } from '@/api/employee';

import type { Employee } from '@/schemas/api/employee';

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
