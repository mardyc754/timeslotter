'use client';

import type { ReservationWithExtendedVisits } from '@/schemas/api/reservation';

import { useAuth } from '@/hooks/auth/useAuth';
import { useReservation } from '@/hooks/reservation/useReservation';

import ReservationDetails from './ReservationDetails';

type AuthenticatedReservationDetailsProps = {
  reservationData: ReservationWithExtendedVisits;
};

export const AuthenticatedReservationDetails = ({
  reservationData
}: AuthenticatedReservationDetailsProps) => {
  const { hasAccess } = useAuth(
    (user) =>
      !!reservationData.bookerEmail &&
      user.email === reservationData.bookerEmail
  );

  const { data } = useReservation(reservationData?.name);

  return (
    <ReservationDetails data={data ?? reservationData} manageable={hasAccess} />
  );
};
