import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { fetchReservationDetails } from '@/server/prefetchReservationData';

import { getAllReservations } from '@/api/reservation';

import type { Reservation } from '@/schemas/api/reservation';

import { Heading1 } from '@/components/atoms/typography/headings';
import { AuthenticatedReservationDetails } from '@/components/organisms/tables/AuthenticatedReservationDetails';

import type { PageProps } from '@/types/general';

export const metadata: Metadata = {
  title: 'Reservation details | Clean and Tidy',
  description: 'Professional cleaning services'
};

export default async function ReservationPage({
  params
}: PageProps<{ name: string }>) {
  const awaitedParams = await params;

  if (!awaitedParams) return notFound();

  const { reservationData, dehydratedState } = await fetchReservationDetails(
    awaitedParams.name
  );

  if (!reservationData || Object.keys(reservationData).length === 0) {
    return notFound();
  }

  return (
    <HydrationBoundary state={dehydratedState}>
      <div className="p-16">
        <Heading1>Reservation details</Heading1>
        <AuthenticatedReservationDetails reservationData={reservationData} />
      </div>
    </HydrationBoundary>
  );
}

export const generateStaticParams = async () => {
  let data: Reservation[] = [];
  try {
    data = await getAllReservations();
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    return [];
  }

  return data.map(({ name }) => ({
    name
  }));
};
