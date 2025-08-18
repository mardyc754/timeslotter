import type { Merge, RequireAtLeastOne, SetOptional } from 'type-fest';
import type { ZodType } from 'zod';

import {
  type Employee,
  type EmployeeWithServicesAndRating,
  type RateEmployeeData,
  employeeRatingSchema,
  employeeWithServicesAndRatingSchema
} from '@timeslotter/validation-schemas/api/employee';
import {
  type EmployeeReservation,
  type VisitPartWithServiceAndReservation,
  employeeReservationsSchema,
  visitPartWithServiceAndReservation
} from '@timeslotter/validation-schemas/api/reservation';
import { basicError } from '@timeslotter/validation-schemas/common';
import { busyHoursData } from '@timeslotter/validation-schemas/forms/orderService';

import type { ReservationStatus } from '@/types/enums';

import { RequestMethod } from './core/constants';
import type { EmployeeBusyHoursQueryOptions } from './types';

type EmployeeReservationQueryOptions = {
  status: ReservationStatus;
};

export type AllEmployeesQueryOptions = RequireAtLeastOne<{
  includeVisits: boolean;
}>;

export const getEmployeeData = (employeeId: number) => {
  return {
    path: `/employees/${employeeId}?includeServices=true&includeRating=true`,
    method: RequestMethod.GET,
    successSchema:
      employeeWithServicesAndRatingSchema as unknown as ZodType<EmployeeWithServicesAndRating>,
    errorSchema: basicError
  };
};

export const getEmployeeVisits = (employeeId: number) => {
  return {
    path: `/employees/${employeeId}/visits`,
    method: RequestMethod.GET,
    successSchema:
      visitPartWithServiceAndReservation.array() as unknown as ZodType<
        VisitPartWithServiceAndReservation[]
      >,
    errorSchema: basicError
  };
};

export const getEmployeeReservations = (
  employeeId: number,
  params?: EmployeeReservationQueryOptions
) => {
  return {
    path: `/employees/${employeeId}/reservations`,
    method: RequestMethod.GET,
    successSchema: employeeReservationsSchema.array() as unknown as ZodType<
      EmployeeReservation[]
    >,
    errorSchema: basicError,
    params
  };
};

export const getEmployeesBusyHours = (
  params?: EmployeeBusyHoursQueryOptions
) => {
  let parsedParams:
    | Merge<EmployeeBusyHoursQueryOptions, { visitIds?: string }>
    | undefined = undefined;

  if (params) {
    parsedParams = {
      ...params,
      reoccurrence: params.reoccurrence,
      reoccurrenceType: params.reoccurrenceType,
      visitIds: params.visitIds?.join(',')
    };
  }

  return {
    path: `/employees/busy-hours`,
    method: RequestMethod.GET,
    successSchema: busyHoursData,
    errorSchema: basicError,
    params: parsedParams
  };
};

export const rateEmployee = (
  employeeId: Employee['id'],
  data: SetOptional<RateEmployeeData, 'clientId'>
) => {
  if (!data.clientId) {
    throw new Error('Client ID is required to rate an employee');
  }

  return {
    path: `/employees/${employeeId}/rate`,
    method: RequestMethod.POST,
    successSchema: employeeRatingSchema,
    errorSchema: basicError,
    data
  };
};
