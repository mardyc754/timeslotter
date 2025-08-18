import { HydrationBoundary } from '@tanstack/react-query';
import { Service } from '@timeslotter/validation-schemas/api/services';
import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';

import { fetchDataForServicePage } from '@/server/service';
import { getCurrentUserSsr } from '@/server/user';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { ChangeServiceDataForm } from '@/components/organisms/forms/ChangeServiceDataForm';

import { isAuthenticated } from '@/utils/userUtils';

import { PageProps } from '@/types/general';

export const metadata: Metadata = {
  title: 'Change service data | Timeslotter Admin',
  description: 'Change service data'
};

const ChangeServiceDataPage = async ({
  params
}: PageProps<{ id: string }, { currentStep: string }>) => {
  const userData = await getCurrentUserSsr();

  const tenantId = isAuthenticated(userData)
    ? userData.company?.subdomain
    : null;

  if (!tenantId) {
    return redirect('/admin');
  }

  const {
    dehydratedState,
    singleServiceData: data,
    allServiceData,
    allServiceExtraRequirements
  } = await fetchDataForServicePage(tenantId, parseInt((await params).id));

  if (!data) {
    return notFound();
  }

  return (
    <HydrationBoundary state={dehydratedState}>
      <WrapperWithHeading title={`Change ${data.name} service data`}>
        <ChangeServiceDataForm
          data={data}
          allServices={allServiceData as Service[]}
          allServiceExtraRequirements={allServiceExtraRequirements}
        />
      </WrapperWithHeading>
    </HydrationBoundary>
  );
};

export default ChangeServiceDataPage;
