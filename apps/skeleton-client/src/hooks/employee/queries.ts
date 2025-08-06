import { useQuery } from '@tanstack/react-query';

import { employee } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { getEmployeeData } from '@/api/employee';

import type { Employee } from '@timeslotter/validation-schemas/api/employee';

export const useEmployeeServiceAndRatingDetails = (
  employeeId: Employee['id']
) => {
  return useQuery({
    queryKey: employee.find(employeeId),
    queryFn: () => clientRequestHandler().handle(getEmployeeData(employeeId)),
    enabled: !!employeeId
  });
};
