import { HydrationBoundary } from '@tanstack/react-query';
import { Metadata } from 'next';
import { redirect } from 'next/navigation';

import { fetchUserData } from '@/server/prefetchUserData';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { BookingRulesForm } from '@/components/organisms/forms/BookingRulesForm';

import { isAdminUser } from '@/utils/userUtils';

export const metadata: Metadata = {
  title: 'Change Booking Rules | Timeslotter',
  description: 'Change booking rules'
};

export default async function BookingRules() {
  const { dehydratedState, userData } = await fetchUserData();

  if (!isAdminUser(userData)) {
    return redirect('/sign-in');
  }

  return (
    <HydrationBoundary state={dehydratedState}>
      <WrapperWithHeading title="Booking Rules">
        {userData.company && (
          <BookingRulesForm companyData={userData.company} />
        )}
      </WrapperWithHeading>
    </HydrationBoundary>
  );
}
