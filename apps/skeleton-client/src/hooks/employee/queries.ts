import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import { employee } from '@/constants/queryKeys';
import { reservation, visit } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import {
  getEmployeeData,
  getEmployeeReservations,
  getEmployeeVisits
} from '@/api/employee';

import type { Employee } from '@timeslotter/validation-schemas/api/employee';

import { getEventsForEmployee } from '@/utils/scheduler';

type useEmployeeVisitsOptions = {
  employeeId: number;
};

export const useEmployeeServiceAndRatingDetails = (
  employeeId: Employee['id']
) => {
  return useQuery({
    queryKey: employee.find(employeeId),
    queryFn: () => clientRequestHandler().handle(getEmployeeData(employeeId)),
    enabled: !!employeeId
  });
};

export function useEmployeeVisits({ employeeId }: useEmployeeVisitsOptions) {
  const { data: visitList, isLoading } = useQuery({
    queryKey: visit.employee(employeeId),
    queryFn: () => clientRequestHandler().handle(getEmployeeVisits(employeeId))
  });

  const { data: reservationList } = useQuery({
    queryKey: reservation.employee(employeeId),
    queryFn: () =>
      clientRequestHandler().handle(getEmployeeReservations(employeeId))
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
