import { CompanyProvider } from '@/providers/CompanyProvider';
import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { getCurrentCompanySsr } from '@/server/api';
import { fetchReservationDetails } from '@/server/prefetchReservationData';

import { Heading1 } from '@/components/atoms/typography/headings/Heading1';
import { AuthenticatedReservationDetails } from '@/components/organisms/tables/AuthenticatedReservationDetails';

import type { PagePropsWithSubdomain } from '@/types/general';

export const metadata: Metadata = {
  title: 'Reservation details | Reservation App',
  description: 'Professional services'
};

export default async function ReservationPage({
  params
}: PagePropsWithSubdomain<{ name: string }>) {
  const awaitedParams = await params;
  // If params are not awaited, it will be an empty object

  if (!awaitedParams) return notFound();

  const { reservationData, dehydratedState } = await fetchReservationDetails(
    awaitedParams.name
  );

  if (!reservationData || Object.keys(reservationData).length === 0) {
    return notFound();
  }

  const companyData = await getCurrentCompanySsr();

  return (
    <HydrationBoundary state={dehydratedState}>
      <CompanyProvider companyData={companyData}>
        <div className="p-16">
          <Heading1>Reservation details</Heading1>
          <AuthenticatedReservationDetails
            reservationData={reservationData}
            withPayments={!!companyData?.hasPaymentGateway}
          />
        </div>
      </CompanyProvider>
    </HydrationBoundary>
  );
}
