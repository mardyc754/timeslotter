'use client';

import { daysBetween } from '@timeslotter/date-utils';
import { AuthenticatedUser } from '@timeslotter/validation-schemas/api/auth';
import type { EmployeeWithVisits } from '@timeslotter/validation-schemas/api/reservation';
import { useMemo, useState } from 'react';

import { useAuth } from '@/hooks/auth/useAuth';
import { useEmployeeListWithVisits } from '@/hooks/employee/queries';
import { useEmployeeVisits } from '@/hooks/employee/queries';

import { LabeledDropdown } from '@/components/molecules/form-fields/LabeledDropdown';
import { IconIndicator } from '@/components/molecules/status-indicators/IconIndicator';
import { Spinner } from '@/components/molecules/status-indicators/Spinner';

import {
  generateIcsFileForAdmin,
  getEventsForAdmin,
  getMaxEndDateFromReservationVisits
} from '@/utils/scheduler';
import { isAuthenticated } from '@/utils/userUtils';

import { Scheduler, type SchedulerProps, type VisitEvent } from './Scheduler';

export type EmployeeWithVisitEvents = Omit<EmployeeWithVisits, 'visitParts'> & {
  visits: VisitEvent[];
};

type AdminSchedulerProps = Omit<
  SchedulerProps,
  'length' | 'events' | 'userRole'
>;

type SchedulerComponentProps = {
  currentUser: AuthenticatedUser;
} & AdminSchedulerProps;

const SchedulerComponent = ({
  currentUser,
  ...props
}: SchedulerComponentProps) => {
  const { isLoading } = useEmployeeVisits({
    employeeId: currentUser.id
  });

  const { employeeList } = useEmployeeListWithVisits();

  const adminEvents = useMemo(() => {
    return getEventsForAdmin(employeeList ?? []);
  }, [employeeList]);

  const dropdownOptions = [
    {
      id: 'all',
      name: 'All'
    },
    {
      id: `${currentUser?.id}`,
      name: `You`
    },
    ...adminEvents
      .filter((employee) => employee.id !== currentUser?.id)
      .map((employee) => ({
        id: `${employee.id}`,
        name: `${employee.firstName} ${employee.lastName}`
      }))
  ];
  const [selectedEmployee, setSelectedEmployee] = useState(dropdownOptions[0]!);

  const visits = useMemo(() => {
    const visits = adminEvents
      .filter((employee) =>
        selectedEmployee.id === 'all'
          ? true
          : selectedEmployee.id === `${employee.id}`
      )
      .flatMap((employee) => employee.visits);
    return visits;
  }, [adminEvents, selectedEmployee]);

  const reservationsTimeslot = useMemo(() => {
    if (!visits) return;

    return daysBetween(getMaxEndDateFromReservationVisits(visits), new Date());
  }, [visits]);

  return isLoading ? (
    <Spinner caption="Loading events..." />
  ) : (
    <Scheduler
      {...props}
      events={visits}
      length={reservationsTimeslot}
      onClickDownloadIcs={() =>
        generateIcsFileForAdmin(visits, currentUser, {
          calendarNameSuffix:
            selectedEmployee.name !== 'You' ? selectedEmployee.name : undefined
        })
      }
      userRole="employee"
      actionsSlot={
        <LabeledDropdown
          label="Show events for"
          options={dropdownOptions}
          value={selectedEmployee}
          onChange={(value) => setSelectedEmployee(value)}
        />
      }
    />
  );
};

export const AdminScheduler = ({ ...props }: AdminSchedulerProps) => {
  const { currentUser, isPending, isLoading } = useAuth();

  if (!isAuthenticated(currentUser) && !isPending) {
    return (
      <IconIndicator variant="error" caption="Cannot load calendar data" />
    );
  }

  return (
    !isLoading && (
      <SchedulerComponent
        currentUser={currentUser as AuthenticatedUser}
        {...props}
      />
    )
  );
};
