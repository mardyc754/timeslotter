'use client';

import type { ReservationWithExtendedVisits } from '@timeslotter/validation-schemas/api/reservation';

import { useAuth } from '@/hooks/auth/useAuth';
import { useReservation } from '@/hooks/reservation/useReservation';

import { ReservationDetails } from './ReservationDetails';

type AuthenticatedReservationDetailsProps = {
  reservationData: ReservationWithExtendedVisits;
  withPayments?: boolean;
};

export const AuthenticatedReservationDetails = ({
  reservationData,
  withPayments = false
}: AuthenticatedReservationDetailsProps) => {
  const { hasAccess } = useAuth((user) => {
    return !!reservationData.bookerId && user.id === reservationData.bookerId;
  });

  const { data } = useReservation(reservationData?.name);

  return (
    <ReservationDetails
      data={data ?? reservationData}
      manageable={hasAccess}
      withPayments={withPayments}
    />
  );
};
