import { QueryClient, dehydrate } from '@tanstack/react-query';
import type {
  Employee,
  EmployeeWithServices
} from '@timeslotter/validation-schemas/api/employee';

import { employee } from '@/constants/queryKeys';

import { ssrRequestHandler } from '@/api/core/ssrRequestHandler';
import { getAllEmployees, getEmployeeWithServices } from '@/api/employee';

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
        const requestHandler = await ssrRequestHandler({
          'x-tenant-id': tenantId
        });

        const res = await requestHandler.handle(
          getEmployeeWithServices(employeeId)
        );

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
        const requestHandler = await ssrRequestHandler({
          'x-tenant-id': tenantId
        });

        const res = await requestHandler.handle(
          getEmployeeWithServices(employeeId)
        );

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
        const requestHandler = await ssrRequestHandler({
          'x-tenant-id': tenantId
        });
        const res = await requestHandler.handle(getAllEmployees());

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
