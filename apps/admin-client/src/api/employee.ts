import {
  type Employee,
  type EmployeeWithServices,
  employeeSchema,
  employeeWithRatingSchema,
  employeeWithServicesSchema
} from '@timeslotter/validation-schemas/api/employee';
import {
  type EmployeeReservation,
  type EmployeeWithVisits,
  type VisitPartWithServiceAndReservation,
  employeeReservationsSchema,
  employeeWithVisitsSchema,
  visitPartWithServiceAndReservation
} from '@timeslotter/validation-schemas/api/reservation';
import { basicError } from '@timeslotter/validation-schemas/common';
import {
  type CreateEmployeeData,
  type EmployeeChangeData,
  createEmployeeErrorSchema
} from '@timeslotter/validation-schemas/forms/employee';
import { busyHoursData } from '@timeslotter/validation-schemas/forms/orderService';
import type { RequireAtLeastOne, Stringified } from 'type-fest';
import type { ZodType } from 'zod';

import type { ReservationStatus } from '@/types/enums';

import { RequestMethod } from './core/constants';
import type { EmployeeBusyHoursQueryOptions } from './types';

type EmployeeReservationQueryOptions = {
  status: ReservationStatus;
};

export type AllEmployeesQueryOptions = RequireAtLeastOne<{
  includeVisits: boolean;
}>;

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

export const getAllEmployees = () => {
  return {
    path: '/employees',
    method: RequestMethod.GET,
    successSchema: employeeWithRatingSchema.array(),
    errorSchema: basicError
  };
};

export const getAllEmployeesWithVisits = () => {
  return {
    path: '/employees?includeVisits=true',
    method: RequestMethod.GET,
    successSchema: employeeWithVisitsSchema.array() as unknown as ZodType<
      EmployeeWithVisits[]
    >,
    errorSchema: basicError,
    params: { includeVisits: true }
  };
};

export const changeEmployeeData = (
  employeeId: Employee['id'],
  data: Partial<EmployeeChangeData>
) => {
  return {
    path: `/employees/${employeeId}`,
    method: RequestMethod.PUT,
    successSchema: employeeSchema,
    errorSchema: basicError,
    data: {
      ...data,
      services: [
        ...(data.services?.primaryServices.map((service) => service.value) ??
          []),
        ...(data.services?.secondaryServices.map((service) => service.value) ??
          [])
      ]
    }
  };
};

export const getEmployeesBusyHours = (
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

  return {
    path: `/employees/busy-hours`,
    method: RequestMethod.GET,
    successSchema: busyHoursData,
    errorSchema: basicError,
    params: parsedParams
  };
};

export const createEmployee = (data: CreateEmployeeData) => {
  return {
    path: '/employees',
    method: RequestMethod.POST,
    successSchema: employeeSchema,
    errorSchema: createEmployeeErrorSchema,
    data: {
      ...data,
      // services: Object.entries(data.services)
      //   .filter(([, value]) => value)
      //   .map(([key]) => parseInt(key))
      services: [
        ...(data.services?.primaryServices.map((service) => service.value) ??
          []),
        ...(data.services?.secondaryServices.map((service) => service.value) ??
          [])
      ]
    }
  };
};

export const getEmployeeById = (id: string) => {
  return {
    path: `/employees/${id}`,
    method: RequestMethod.GET,
    successSchema: employeeSchema,
    errorSchema: basicError
  };
};

export const getEmployeeWithServices = (id: string) => {
  return {
    path: `/employees/${id}`,
    method: RequestMethod.GET,
    successSchema:
      employeeWithServicesSchema as unknown as ZodType<EmployeeWithServices>,
    errorSchema: basicError,
    params: { includeServices: true }
  };
};
