import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';

import { fetchUserData } from '@/server/app-router/prefetchUserData';

import { getServiceById } from '@/api/services';

import { Heading1 } from '@/components/atoms/typography/headings';
import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { ChangeServiceDataForm } from '@/components/organisms/forms/ChangeServiceDataForm';
import { CreateServiceForm } from '@/components/organisms/forms/CreateServiceForm';

import { isAdminUser } from '@/utils/userUtils';

import { PageProps } from '@/types/general';

export const metadata: Metadata = {
  title: 'Create Service | Clean and Tidy',
  description: 'Professional cleaning services'
};

const ChangeServiceDataPage = async ({
  params,
  searchParams
}: PageProps<{ id: string }, { currentStep: string }>) => {
  const data = await getServiceById(params.id);
  if (!data) {
    return notFound();
  }

  //   const initialData = await fetchUserData();

  //   const { userData, dehydratedState } = initialData;

  //   if (!isAdminUser(userData)) {
  //     return redirect('/sign-in');
  //   }

  return (
    // <HydrationBoundary state={dehydratedState}>
    <WrapperWithHeading title={`Change ${data.name} service data`}>
      <ChangeServiceDataForm />
    </WrapperWithHeading>
    // </HydrationBoundary>
  );
};

export default ChangeServiceDataPage;
