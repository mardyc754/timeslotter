import type { ZodType } from 'zod';

import {
  type ReservationWithExtendedVisits,
  reservationWithExtendedVisitsSchema
} from '@/schemas/api/reservation';
import { basicError } from '@/schemas/common';

import { RequestMethod } from './core/constants';

export const getClientReservations = (clientId: number) => {
  return {
    path: `/clients/${clientId}/reservations`,
    method: RequestMethod.GET,
    successSchema:
      reservationWithExtendedVisitsSchema.array() as unknown as ZodType<
        ReservationWithExtendedVisits[]
      >,
    errorSchema: basicError
  };
};
