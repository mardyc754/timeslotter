import { type Frequency } from '@timeslotter/validation-schemas/api/frequency';
import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { type SetNonNullable } from 'type-fest';

import { getFrequencySsr } from '@/server/frequency';
import { getCurrentUserSsr } from '@/server/user';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { ChangeFrequencyForm } from '@/components/organisms/forms/ChangeFrequencyForm';

import { isAuthenticated } from '@/utils/userUtils';

import type { PageProps } from '@/types/general';

export const metadata: Metadata = {
  title: 'Change discount data | Timeslotter Admin',
  description: 'Change discount data'
};

const ChangeDiscountDataPage = async ({
  params
}: PageProps<{ id: string }, { currentStep: string }>) => {
  const userData = await getCurrentUserSsr();

  const tenantId = isAuthenticated(userData)
    ? userData.company?.subdomain
    : null;

  if (!tenantId) {
    return redirect('/admin');
  }

  const frequency = await getFrequencySsr(
    parseInt((await params).id),
    tenantId
  );

  if (!frequency) {
    return notFound();
  }

  return (
    <WrapperWithHeading title="Change discount data">
      {/* reoccirrenceType is nullable only for the single reservation, but we don't want to edit single reservation anyway */}
      {frequency.reoccurrenceType && (
        <ChangeFrequencyForm
          data={frequency as SetNonNullable<Frequency, 'reoccurrenceType'>}
        />
      )}
    </WrapperWithHeading>
  );
};

export default ChangeDiscountDataPage;
