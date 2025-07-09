import type { RequireAtLeastOne, Stringified } from 'type-fest';
import type { ZodType } from 'zod';

import {
  type Employee,
  type EmployeeWithServices,
  employeeSchema,
  employeeWithServicesSchema
} from '@/schemas/api/employee';
import {
  type EmployeeReservation,
  type EmployeeWithVisits,
  type VisitPartWithServiceAndReservation,
  employeeReservationsSchema,
  employeeWithVisitsSchema,
  visitPartWithServiceAndReservation
} from '@/schemas/api/reservation';
import { basicError } from '@/schemas/common';
import {
  type CreateEmployeeData,
  type EmployeeChangeData,
  createEmployeeErrorSchema
} from '@/schemas/forms/admin';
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

export const getEmployeeVisits = async (
  tenantId: string,
  employeeId: number
) => {
  return await handleFetchingData({
    path: `/employees/${employeeId}/visits`,
    method: 'get',
    successSchema:
      visitPartWithServiceAndReservation.array() as unknown as ZodType<
        VisitPartWithServiceAndReservation[]
      >,
    errorSchema: basicError,
    headers: {
      'x-tenant-id': tenantId
    }
  });
};

export const getEmployeeReservations = async (
  tenantId: string,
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
    params,
    headers: {
      'x-tenant-id': tenantId
    }
  });
};

export const getAllEmployees = async (
  tenantId: string,
  headers?: Record<string, string | null>
) => {
  return await handleFetchingData({
    path: '/employees',
    method: 'get',
    successSchema: employeeSchema.array(),
    errorSchema: basicError,
    headers: {
      ...headers,
      'x-tenant-id': tenantId
    }
  });
};

export const getAllEmployeesWithVisits = async (tenantId: string) => {
  return await handleFetchingData({
    path: '/employees',
    method: 'get',
    successSchema: employeeWithVisitsSchema.array() as unknown as ZodType<
      EmployeeWithVisits[]
    >,
    errorSchema: basicError,
    params: { includeVisits: true },
    headers: {
      'x-tenant-id': tenantId
    }
  });
};

export const changeEmployeeData = async (
  tenantId: string,
  employeeId: Employee['id'],
  data: Partial<EmployeeChangeData>
) => {
  const changeData = {
    ...data,
    services: [
      ...(data.services?.primaryServices ?? []),
      ...(data.services?.secondaryServices ?? [])
    ]
  };
  return await handleFetchingData({
    path: `/employees/${employeeId}`,
    method: 'put',
    successSchema: employeeSchema,
    errorSchema: basicError,
    data: changeData,
    headers: {
      'x-tenant-id': tenantId
    }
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

export const createEmployee = async (
  tenantId: string,
  data: CreateEmployeeData
) => {
  return await handleFetchingData({
    path: '/employees',
    method: 'post',
    successSchema: employeeSchema,
    errorSchema: createEmployeeErrorSchema,
    data: {
      ...data,
      // services: Object.entries(data.services)
      //   .filter(([, value]) => value)
      //   .map(([key]) => parseInt(key))
      services: [
        ...(data.services?.primaryServices ?? []),
        ...(data.services?.secondaryServices ?? [])
      ]
    },
    headers: {
      'x-tenant-id': tenantId
    }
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

export const getEmployeeWithServices = async (
  tenantId: string,
  id: string,
  headers?: Record<string, string | null>
) => {
  return await handleFetchingData({
    path: `/employees/${id}`,
    method: 'get',
    successSchema:
      employeeWithServicesSchema as unknown as ZodType<EmployeeWithServices>,
    errorSchema: basicError,
    params: { includeServices: true },
    headers: {
      ...headers,
      'x-tenant-id': tenantId
    }
  });
};
