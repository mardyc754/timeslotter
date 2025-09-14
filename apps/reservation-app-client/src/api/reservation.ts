import type { ZodType } from 'zod';

import {
  type CreatedReservation,
  type Reservation,
  type ReservationWithExtendedVisits,
  createdReservationSchema,
  reservationSchema,
  reservationWithExtendedVisitsSchema
} from '@timeslotter/validation-schemas/api/reservation';
import { basicError } from '@timeslotter/validation-schemas/common';
import type { ReservationCreationData } from '@timeslotter/validation-schemas/forms/orderService';

import { RequestMethod } from './core/constants';

export const createReservation = (data: ReservationCreationData) => {
  return {
    path: '/reservations',
    method: RequestMethod.POST,
    successSchema:
      createdReservationSchema as unknown as ZodType<CreatedReservation>,
    errorSchema: basicError,
    data
  };
};

export const getReservationByName = (name: string) => {
  return {
    path: `/reservations/${name}`,
    method: RequestMethod.GET,
    successSchema:
      reservationWithExtendedVisitsSchema as unknown as ZodType<ReservationWithExtendedVisits>,
    errorSchema: basicError,
    params: {
      includeVisits: true,
      includeServices: true,
      includeAddress: true
    }
  };
};

export const getAllReservations = () => {
  return {
    path: '/reservations',
    method: RequestMethod.GET,
    successSchema: reservationSchema.array() as ZodType<Reservation[]>,
    errorSchema: basicError
  };
};

export const confirmReservation = (
  reservationName: string,
  employeeId: number
) => {
  return {
    path: `/reservations/${reservationName}/confirm`,
    method: RequestMethod.PUT,
    successSchema: reservationSchema as unknown as ZodType<Reservation>,
    errorSchema: basicError,
    data: { employeeId }
  };
};

export const cancelReservation = (reservationName: string) => {
  return {
    path: `/reservations/${reservationName}/cancel`,
    method: RequestMethod.PUT,
    successSchema:
      reservationWithExtendedVisitsSchema as unknown as ZodType<ReservationWithExtendedVisits>,
    errorSchema: basicError
  };
};
