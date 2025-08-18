import type { VisitWithEmployees } from '@timeslotter/validation-schemas/api/reservation';

import { StatusIndicator } from '@/components/atoms/typography/StatusIndicator';

import { convertToCamelCase } from '@/utils/stringUtils';
import { getVisitEmployeesWithStatuses } from '@/utils/visitUtils';

import { SecondaryListWrapper } from '../wrappers/SecondaryListWrapper';

interface EmployeeListProps {
  data: VisitWithEmployees;
}

export const EmployeeSecondaryList = ({ data }: EmployeeListProps) => {
  const employeesWithStatuses = getVisitEmployeesWithStatuses(data);

  return (
    <SecondaryListWrapper title="Assigned employees">
      <ul className="list-inside list-disc">
        {employeesWithStatuses.map(({ employee, status }, index) => (
          <div
            className="flex justify-between"
            key={`SingleReservationEmployee-${convertToCamelCase(
              employee.firstName
            )}-${index}`}
          >
            <li className="text-lg">
              <span className="font-semibold">{`${employee.firstName} ${employee.lastName}`}</span>
              {` (${employee.email})`}
            </li>
            <StatusIndicator perspective="employee" status={status} />
          </div>
        ))}
      </ul>
    </SecondaryListWrapper>
  );
};
