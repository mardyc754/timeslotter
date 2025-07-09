import { QueryClient, dehydrate } from '@tanstack/react-query';
import { headers } from 'next/headers';

import { employee } from '@/constants/queryKeys';

import { getAllEmployees, getEmployeeWithServices } from '@/api/employee';

import type { Employee, EmployeeWithServices } from '@/schemas/api/employee';

export const fetchEmployeeData = async (
  tenantId: string,
  employeeId: string
) => {
  const queryClient = new QueryClient();

  if (!employeeId || isNaN(parseInt(employeeId))) {
    return {
      dehydratedState: dehydrate(queryClient),
      employeeData: undefined
    };
  }

  let employeeData: EmployeeWithServices | undefined;

  try {
    employeeData = await queryClient.fetchQuery({
      // eslint-disable-next-line @tanstack/query/exhaustive-deps
      queryKey: employee.findServices(parseInt(employeeId)),
      queryFn: async () => {
        const res = await getEmployeeWithServices(tenantId, employeeId);

        return res;
      }
    });
  } catch (error) {
    console.error(error);
  }

  return {
    dehydratedState: dehydrate(queryClient),
    employeeData
  };
};

export const prefetchEmployeeDataForPage = async (
  tenantId: string,
  employeeId: string
) => {
  const queryClient = new QueryClient();
  let employeeData: EmployeeWithServices | undefined;
  let allEmployeesData: Employee[] = [];

  if (!employeeId || isNaN(parseInt(employeeId))) {
    return {
      dehydratedState: dehydrate(queryClient),
      employeeData: undefined
    };
  }

  try {
    employeeData = await queryClient.fetchQuery({
      // eslint-disable-next-line @tanstack/query/exhaustive-deps
      queryKey: employee.findServices(parseInt(employeeId)),
      queryFn: async () => {
        const res = await getEmployeeWithServices(tenantId, employeeId, {
          Cookie: (await headers()).get('cookie') || ''
        });

        return res;
      }
    });
  } catch (error) {
    console.error(error);
  }

  try {
    allEmployeesData = await queryClient.fetchQuery({
      queryKey: employee.all,
      queryFn: async () => {
        const res = await getAllEmployees(tenantId, {
          Cookie: (await headers()).get('cookie') || ''
        });

        return res;
      }
    });
  } catch (error) {
    console.error(error);
  }

  return {
    dehydratedState: dehydrate(queryClient),
    employeeData,
    allEmployeesData
  };
};
