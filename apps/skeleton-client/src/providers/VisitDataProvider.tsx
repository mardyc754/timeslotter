import { createContext } from 'react';

import type {
  ReservationWithExtendedVisits,
  VisitWithEmployees
} from '@timeslotter/validation-schemas/api/reservation';

export const VisitDataContext = createContext<{
  visitData: VisitWithEmployees | null;
  reservationName: ReservationWithExtendedVisits['name'] | null;
  services: ReservationWithExtendedVisits['services'];
}>({
  visitData: null,
  reservationName: null,
  services: []
});
