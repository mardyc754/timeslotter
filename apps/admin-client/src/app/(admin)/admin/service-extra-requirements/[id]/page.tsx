import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';

import { getServiceExtraRequirementSsr } from '@/server/service-extra-requirement';
import { getCurrentUserSsr } from '@/server/user';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { ChangeServiceExtraRequirementForm } from '@/components/organisms/forms/ChangeServiceExtraRequirementForm';

import { isAuthenticated } from '@/utils/userUtils';

import type { PageProps } from '@/types/general';

export const metadata: Metadata = {
  title: 'Change service data | Timeslotter Admin',
  description: 'Change service data'
};

const ChangeServiceExtraRequirementDataPage = async ({
  params
}: PageProps<{ id: string }, { currentStep: string }>) => {
  const userData = await getCurrentUserSsr();

  const tenantId = isAuthenticated(userData)
    ? userData.company?.subdomain
    : null;

  if (!tenantId) {
    return redirect('/admin');
  }

  const serviceExtraRequirement = await getServiceExtraRequirementSsr(
    parseInt((await params).id),
    tenantId
  );

  if (!serviceExtraRequirement) {
    return notFound();
  }

  return (
    <WrapperWithHeading title={`Change service requirement data`}>
      <ChangeServiceExtraRequirementForm data={serviceExtraRequirement} />
    </WrapperWithHeading>
  );
};

export default ChangeServiceExtraRequirementDataPage;
