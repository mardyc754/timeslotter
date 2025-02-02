import { HydrationBoundary } from '@tanstack/react-query';
import { Metadata } from 'next';

import { fetchCompanyData } from '@/server/prefetchCompanyData';

import { redirectIfUnauthenticated } from '@/hooks/auth/redirectIfUnauthenticated';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { BookingRulesForm } from '@/components/organisms/forms/BookingRulesForm';

export const metadata: Metadata = {
  title: 'Change Booking Rules | Timeslotter',
  description: 'Change booking rules'
};

export default async function BookingRules() {
  const { dehydratedState, companyData } = await fetchCompanyData(1); // TODO: Hardcoded ID for now, make it dynamic

  await redirectIfUnauthenticated();

  return (
    <HydrationBoundary state={dehydratedState}>
      <WrapperWithHeading title="Booking Rules">
        <BookingRulesForm companyData={companyData} />
      </WrapperWithHeading>
    </HydrationBoundary>
  );
}
