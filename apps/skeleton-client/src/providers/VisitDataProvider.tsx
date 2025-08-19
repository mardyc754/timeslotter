import { createContext } from 'react';

import type {
  ReservationWithExtendedVisits,
  VisitWithEmployees
} from '@timeslotter/validation-schemas/api/reservation';

export const VisitDataContext = createContext<{
  visitData: VisitWithEmployees | null;
  reservationName: ReservationWithExtendedVisits['name'] | null;
  stripeCouponId: ReservationWithExtendedVisits['stripeCouponId'] | null;
  services: ReservationWithExtendedVisits['services'];
}>({
  visitData: null,
  reservationName: null,
  stripeCouponId: null,
  services: []
});
