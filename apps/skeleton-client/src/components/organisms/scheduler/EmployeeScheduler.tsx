'use client';

import { useMemo } from 'react';

import type { Employee } from '@timeslotter/validation-schemas/api/employee';
import type { EmployeeWithVisits } from '@timeslotter/validation-schemas/api/reservation';

import { useEmployeeVisits } from '@/hooks/employee/useEmployeeVisits';

import { Spinner } from '@/components/molecules/status-indicators/Spinner';

import {
  generateIscFileForEmployee,
  getMaxEndDateFromReservationVisits
} from '@/utils/scheduler';

import { daysBetween } from '@timeslotter/date-utils';

import { Scheduler, type SchedulerProps, type VisitEvent } from './Scheduler';

export type EmployeeWithVisitEvents = Omit<EmployeeWithVisits, 'visitParts'> & {
  visits: VisitEvent[];
};

type EmployeeSchedulerProps = {
  employeeData: Employee;
} & Omit<SchedulerProps, 'length' | 'events' | 'userRole'>;

export const EmployeeScheduler = ({
  employeeData,
  ...props
}: EmployeeSchedulerProps) => {
  const { visitEvents, isLoading, visitList } = useEmployeeVisits({
    employeeId: employeeData.id
  });

  const reservationsTimeslot = useMemo(() => {
    if (!visitEvents) return;

    return daysBetween(
      getMaxEndDateFromReservationVisits(visitEvents),
      new Date()
    );
  }, [visitEvents]);

  return isLoading ? (
    <Spinner caption="Loading events..." />
  ) : (
    <Scheduler
      {...props}
      userRole="employee"
      onClickDownloadIcs={() =>
        generateIscFileForEmployee(visitList ?? [], employeeData)
      }
      className="w-full"
      events={visitEvents}
      length={reservationsTimeslot}
    />
  );
};
