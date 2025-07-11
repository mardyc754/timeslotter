import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { getCurrentCompanySsr } from '@/server/api';
import { fetchReservationDetails } from '@/server/prefetchReservationData';

import { clientRequestHandler } from '@/api/core/clientAPI';
import { getAllReservations } from '@/api/reservation';

import type { Reservation } from '@/schemas/api/reservation';

import { Heading1 } from '@/components/atoms/typography/headings/Heading1';
import { AuthenticatedReservationDetails } from '@/components/organisms/tables/AuthenticatedReservationDetails';

import type { PageProps } from '@/types/general';

export const metadata: Metadata = {
  title: 'Reservation details | Reservation App',
  description: 'Professional services'
};

export default async function ReservationPage({
  params
}: PageProps<{ name: string }>) {
  const awaitedParams = await params;
  // If params are not awaited, it will be an empty object

  if (!awaitedParams) return notFound();

  const { reservationData, dehydratedState } = await fetchReservationDetails(
    awaitedParams.name
  );

  const companyData = await getCurrentCompanySsr();

  if (!reservationData || Object.keys(reservationData).length === 0) {
    return notFound();
  }

  return (
    <HydrationBoundary state={dehydratedState}>
      <div className="p-16">
        <Heading1>Reservation details</Heading1>
        <AuthenticatedReservationDetails
          reservationData={reservationData}
          withPayments={!!companyData?.hasPaymentGateway}
        />
      </div>
    </HydrationBoundary>
  );
}

export const generateStaticParams = async () => {
  let data: Reservation[] = [];
  try {
    data = await clientRequestHandler().handle(getAllReservations());
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    return [];
  }

  return data.map(({ name }) => ({
    name
  }));
};
