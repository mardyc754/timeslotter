import type { RequireAtLeastOne, Stringified } from 'type-fest';
import type { ZodType } from 'zod';

import { employeeSchema } from '@/schemas/api/employee';
import {
  type EmployeeReservation,
  type VisitPartWithServiceAndReservation,
  employeeReservationsSchema,
  visitPartWithServiceAndReservation
} from '@/schemas/api/reservation';
import { basicError } from '@/schemas/common';
import { busyHoursData } from '@/schemas/forms/orderService';

import type { ReservationStatus } from '@/types/enums';

import { handleFetchingData } from './handleFetchingData';
import type { EmployeeBusyHoursQueryOptions } from './types';

type EmployeeReservationQueryOptions = {
  status: ReservationStatus;
};

export type AllEmployeesQueryOptions = RequireAtLeastOne<{
  includeVisits: boolean;
}>;

export const getEmployeeVisits = async (employeeId: number) => {
  return await handleFetchingData({
    path: `/employees/${employeeId}/visits`,
    method: 'get',
    successSchema:
      visitPartWithServiceAndReservation.array() as unknown as ZodType<
        VisitPartWithServiceAndReservation[]
      >,
    errorSchema: basicError
  });
};

export const getEmployeeReservations = async (
  employeeId: number,
  params?: EmployeeReservationQueryOptions
) => {
  return await handleFetchingData({
    path: `/employees/${employeeId}/reservations`,
    method: 'get',
    successSchema: employeeReservationsSchema.array() as unknown as ZodType<
      EmployeeReservation[]
    >,
    errorSchema: basicError,
    params
  });
};

export const getEmployeesBusyHours = async (
  params?: EmployeeBusyHoursQueryOptions
) => {
  let parsedParams: Stringified<EmployeeBusyHoursQueryOptions> | undefined =
    undefined;

  if (params) {
    parsedParams = {
      ...params,
      frequency: params.frequency as string | undefined,
      visitIds: params.visitIds?.join(',')
    };
  }

  return await handleFetchingData({
    path: `/employees/busy-hours`,
    method: 'get',
    successSchema: busyHoursData,
    errorSchema: basicError,
    params: parsedParams
  });
};

export const getEmployeeById = async (id: string) => {
  return await handleFetchingData({
    path: `/employees/${id}`,
    method: 'get',
    successSchema: employeeSchema,
    errorSchema: basicError
  });
};
