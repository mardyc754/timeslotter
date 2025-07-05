import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { fetchDataForServicePage } from '@/server/service';

import { redirectIfUnauthenticated } from '@/hooks/auth/redirectIfUnauthenticated';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { ChangeServiceDataForm } from '@/components/organisms/forms/ChangeServiceDataForm';

import { PageProps } from '@/types/general';

export const metadata: Metadata = {
  title: 'Change service data | Timeslotter Admin',
  description: 'Change service data'
};

const ChangeServiceDataPage = async ({
  params
}: PageProps<{ id: string }, { currentStep: string }>) => {
  await redirectIfUnauthenticated();

  const {
    dehydratedState,
    singleServiceData: data,
    allServiceData
  } = await fetchDataForServicePage(parseInt((await params).id));

  if (!data) {
    return notFound();
  }

  return (
    <HydrationBoundary state={dehydratedState}>
      <WrapperWithHeading title={`Change ${data.name} service data`}>
        <ChangeServiceDataForm data={data} allServices={allServiceData} />
      </WrapperWithHeading>
    </HydrationBoundary>
  );
};

export default ChangeServiceDataPage;
