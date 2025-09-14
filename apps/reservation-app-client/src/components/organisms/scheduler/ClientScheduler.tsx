'use client';

import { useMemo } from 'react';

import type { Client } from '@timeslotter/validation-schemas/api/client';
import type { EmployeeWithVisits } from '@timeslotter/validation-schemas/api/reservation';

import { useAuth } from '@/hooks/auth/useAuth';
import { useClientReservations } from '@/hooks/client/useClientReservations';

import { IconIndicator } from '@/components/molecules/status-indicators/IconIndicator';
import { Spinner } from '@/components/molecules/status-indicators/Spinner';

import {
  generateIcsForClient,
  getEventsForClient,
  getMaxEndDateFromReservationVisits
} from '@/utils/scheduler';

import { daysBetween } from '@timeslotter/date-utils';

import { Scheduler, type SchedulerProps, type VisitEvent } from './Scheduler';

export type EmployeeWithVisitEvents = Omit<EmployeeWithVisits, 'visitParts'> & {
  visits: VisitEvent[];
};

type ClientSchedulerProps = {
  clientId: Client['id'];
} & Omit<SchedulerProps, 'length' | 'events' | 'userRole'>;

export const ClientScheduler = ({
  clientId,
  ...props
}: ClientSchedulerProps) => {
  const { currentUser, isPending } = useAuth();

  const { data: reservationList, isLoading } = useClientReservations(clientId);

  const visits = useMemo(() => {
    if (!reservationList) return [];

    return reservationList.flatMap((reservation) =>
      getEventsForClient(reservation)
    );
  }, [reservationList]);

  const reservationsTimeslot = useMemo(() => {
    if (!visits) return;

    return daysBetween(getMaxEndDateFromReservationVisits(visits), new Date());
  }, [visits]);

  if (!currentUser && !isPending) {
    return (
      <IconIndicator variant="error" caption="Cannot load calendar data" />
    );
  }

  return isLoading ? (
    <Spinner caption="Loading events..." />
  ) : (
    <Scheduler
      {...props}
      events={visits}
      length={reservationsTimeslot}
      onClickDownloadIcs={() =>
        generateIcsForClient(reservationList ?? [], currentUser!)
      }
      userRole="client"
    />
  );
};
