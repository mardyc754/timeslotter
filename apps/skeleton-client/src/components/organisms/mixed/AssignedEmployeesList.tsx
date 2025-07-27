import { Separator } from '@radix-ui/react-dropdown-menu';

import type { Employee } from '@timeslotter/validation-schemas/api/employee';
import type { VisitWithEmployees } from '@timeslotter/validation-schemas/api/reservation';

import { EmployeeConfirmationIndicator } from '@/components/molecules/status-indicators/EmployeeConfirmationIndicator';
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/shadcn/ui/popover';

import { convertToCamelCase } from '@/utils/stringUtils';
import { getVisitEmployeesWithStatuses } from '@/utils/visitUtils';

import type { ReservationStatus } from '@/types/enums';

type AssignedEmployeesListProps = {
  data: VisitWithEmployees;
};

type EmployeeDetailsProps = {
  data: ReturnType<typeof getVisitEmployeesWithStatuses>[number];
  children?: React.ReactNode;
};

type AssignedEmployeePopoverProps = {
  data: ReturnType<typeof getVisitEmployeesWithStatuses>;
};

export const EmployeeDetails = ({ data, children }: EmployeeDetailsProps) => {
  return (
    <div className="flex">
      <div
        className="grid flex-1 text-left text-sm leading-tight"
        key={`AssignedEmployee-${convertToCamelCase(data.firstName)}-${data.id}`}
      >
        <span className="truncate font-semibold">
          {data.firstName} {data.lastName}
        </span>
        <span className="truncate text-xs">{data.email}</span>
        {children}
      </div>
      <EmployeeConfirmationIndicator status={data.status} />
    </div>
  );
};

const AssignedEmployeesPopover = ({ data }: AssignedEmployeePopoverProps) => {
  const firstEmployeeName = `${data[0]?.firstName} ${data[0]?.lastName}`;
  const plusMoreSuffix = data.length > 1 ? ` +${data.length - 1} more` : '';

  return (
    <Popover>
      <PopoverTrigger asChild>
        <span className="hover:cursor-pointer">{`${firstEmployeeName} ${plusMoreSuffix}`}</span>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        {data.map((employee, index, arr) => {
          return (
            <EmployeeDetails
              data={employee}
              key={`AssignedEmployee-${convertToCamelCase(
                employee.firstName
              )}-${employee.id}`}
            >
              {index > 0 && index < arr.length - 1 && <Separator />}
            </EmployeeDetails>
          );
        })}
      </PopoverContent>
    </Popover>
  );
};

export const AssignedEmployeesList = ({ data }: AssignedEmployeesListProps) => {
  const employeesWithStatuses = getVisitEmployeesWithStatuses(data);

  if (employeesWithStatuses.length === 0) {
    return <span className="text-sm">No employees assigned</span>;
  } else if (employeesWithStatuses.length === 1) {
    const employee = employeesWithStatuses[0];

    return (
      <EmployeeDetails
        data={employee as Employee & { status: ReservationStatus }}
      />
    );
  }

  return <AssignedEmployeesPopover data={employeesWithStatuses} />;
};
