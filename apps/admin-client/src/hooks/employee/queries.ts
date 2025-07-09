import { skipToken, useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import { employee, reservation, visit } from '@/constants/queryKeys';

import {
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
    queryFn: tenantId ? () => getAllEmployeesWithVisits(tenantId) : skipToken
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
      ? () => getEmployeeVisits(tenantId, employeeId)
      : skipToken,
    enabled: !!tenantId
  });

  const { data: reservationList } = useQuery({
    queryKey: reservation.employee(employeeId),
    queryFn: tenantId
      ? () => getEmployeeReservations(tenantId, employeeId)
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
