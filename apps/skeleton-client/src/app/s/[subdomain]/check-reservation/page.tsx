import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';

import { prefetchCompanyAndUserData } from '@/server/user';

import { Heading1 } from '@/components/atoms/typography/headings/Heading1';
import { FindReservationForm } from '@/components/organisms/forms/FindReservationForm';

export const metadata: Metadata = {
  title: 'Check Reservation | Reservation App',
  description: 'Professional services'
};

const CheckReservationPage = async () => {
  const { dehydratedState } = await prefetchCompanyAndUserData();

  return (
    <HydrationBoundary state={dehydratedState}>
      <div className="p-16">
        <Heading1>Check reservation</Heading1>
        <FindReservationForm />
      </div>
    </HydrationBoundary>
  );
};

export default CheckReservationPage;
