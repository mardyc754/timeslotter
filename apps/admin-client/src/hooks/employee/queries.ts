import { skipToken, useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import { employee, reservation, visit } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import {
  getAllEmployees,
  getAllEmployeesWithVisits,
  getEmployeeReservations,
  getEmployeeVisits
} from '@/api/employee';

import { getEventsForEmployee } from '@/utils/scheduler';

import { useAuth } from '../auth/useAuth';

type useEmployeeVisitsOptions = {
  employeeId: number;
};

export function useEmployeeListWithVisits() {
  const { currentUser } = useAuth();
  const tenantId = currentUser?.company?.subdomain;

  const { data: employeeList, isLoading } = useQuery({
    queryKey: employee.filters({ includeVisits: true }),
    queryFn: tenantId
      ? () =>
          clientRequestHandler({
            'x-tenant-id': tenantId
          }).handle(getAllEmployeesWithVisits())
      : skipToken
  });

  return {
    employeeList,
    isLoading
  };
}

export function useEmployeesWithRating() {
  const { currentUser } = useAuth();
  const tenantId = currentUser?.company?.subdomain;

  const { data: employeeList, isLoading } = useQuery({
    queryKey: employee.filters(),
    queryFn: tenantId
      ? () =>
          clientRequestHandler({
            'x-tenant-id': tenantId
          }).handle(getAllEmployees())
      : skipToken
  });

  return {
    employeeList,
    isLoading
  };
}

export function useEmployeeVisits({ employeeId }: useEmployeeVisitsOptions) {
  const { currentUser } = useAuth();
  const tenantId = currentUser?.company?.subdomain;

  const { data: visitList, isLoading } = useQuery({
    queryKey: visit.employee(employeeId),
    queryFn: tenantId
      ? () =>
          clientRequestHandler({
            'x-tenant-id': tenantId
          }).handle(getEmployeeVisits(employeeId))
      : skipToken,
    enabled: !!tenantId
  });

  const { data: reservationList } = useQuery({
    queryKey: reservation.employee(employeeId),
    queryFn: tenantId
      ? () =>
          clientRequestHandler({
            'x-tenant-id': tenantId
          }).handle(getEmployeeReservations(employeeId))
      : skipToken,
    enabled: !!tenantId
  });

  const visitEvents = useMemo(
    () => getEventsForEmployee(visitList ?? []),
    [visitList]
  );

  return {
    visitList,
    reservationList,
    visitEvents,
    isLoading
  };
}
