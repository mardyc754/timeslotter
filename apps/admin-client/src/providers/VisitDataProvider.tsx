import type {
  ReservationWithExtendedVisits,
  VisitWithEmployees
} from '@timeslotter/validation-schemas/api/reservation';
import { createContext } from 'react';

export const VisitDataContext = createContext<{
  visitData: VisitWithEmployees | null;
  reservationName: ReservationWithExtendedVisits['name'] | null;
}>({
  visitData: null,
  reservationName: null
});
