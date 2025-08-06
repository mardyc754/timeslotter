import type { Employee } from '@timeslotter/validation-schemas/api/employee';

import { useEmployeeServiceAndRatingDetails } from '@/hooks/employee/queries';

import { Spinner } from '@/components/molecules/status-indicators/Spinner';

type EmployeeDetailsDialogContentProps = {
  employeeId: Employee['id'];
};
export const EmployeeDetailsDialogContent = ({
  employeeId
}: EmployeeDetailsDialogContentProps) => {
  const { data, isLoading } = useEmployeeServiceAndRatingDetails(employeeId);
  return isLoading ? (
    <Spinner />
  ) : (
    <div className="p-4">
      <h2 className="text-lg font-bold">Employee Details</h2>
      <p>ID: {data?.id}</p>
      <p>
        Name: {data?.firstName} {data?.lastName}
      </p>
      <p>Email: {data?.email}</p>
      <p>Phone: {data?.phone}</p>
    </div>
  );
};
