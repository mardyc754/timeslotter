'use client';

import type { ReservationWithExtendedVisits } from '@timeslotter/validation-schemas/api/reservation';

import { useAuth } from '@/hooks/auth/useAuth';
import { useReservation } from '@/hooks/reservation/useReservation';

import { ReservationDetails } from './ReservationDetails';

type AuthenticatedReservationDetailsProps = {
  reservationData: ReservationWithExtendedVisits;
};

export const AuthenticatedReservationDetails = ({
  reservationData
}: AuthenticatedReservationDetailsProps) => {
  const { currentUser } = useAuth(true);
  const { data } = useReservation(reservationData?.name);

  return (
    <ReservationDetails
      data={data ?? reservationData}
      manageable={currentUser?.id === reservationData.bookerId}
    />
  );
};
