import { createContext } from 'react';

import type {
  ReservationWithExtendedVisits,
  VisitWithEmployees
} from '@/schemas/api/reservation';
import { OrderedService } from '@/schemas/api/services';

export const VisitDataContext = createContext<{
  visitData: VisitWithEmployees | null;
  reservationName: ReservationWithExtendedVisits['name'] | null;
  services: OrderedService[];
}>({
  visitData: null,
  reservationName: null,
  services: []
});
