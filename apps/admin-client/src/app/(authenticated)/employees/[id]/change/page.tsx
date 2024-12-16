import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';

import { fetchUserData } from '@/server/app-router/prefetchUserData';
import { fetchEmployeeData } from '@/server/prefetchEmployeeData';

import { getAllEmployees } from '@/api/employee';

import type { Employee } from '@/schemas/api/employee';

import { Heading1 } from '@/components/atoms/typography/headings';
import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { ChangeEmployeeDataForm } from '@/components/organisms/forms/ChangeEmployeeDataForm';

import { isAdminUser } from '@/utils/userUtils';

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

  const { employeeData } = await fetchEmployeeData(params.id);
  const { userData, dehydratedState } = await fetchUserData();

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

export const getStaticPaths = async () => {
  let data: Employee[] = [];
  try {
    data = await getAllEmployees();
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    return { paths: [], fallback: true }; // temporary
  }

  return {
    paths: data.map(({ id }) => ({
      params: {
        id: `${id}`
      }
    })),
    fallback: true
  };
};
