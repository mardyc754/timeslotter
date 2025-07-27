import {
  displayDateWithHours,
  getClosestDateFromNow,
  isAfter
} from '@timeslotter/date-utils';
import type { ReservationWithVisits } from '@timeslotter/validation-schemas/api/reservation';
import * as React from 'react';

import { frequencyToDescriptionMap } from '@/constants/mappings';

import { Button } from '@/components/atoms/buttons/Button';
import { StatusIndicator } from '@/components/atoms/typography/StatusIndicator';

import {
  getMainServiceForReservation,
  getReservationEndDate,
  getReservationStatus
} from '@/utils/reservationUtils';
import { getVisitStartEndDates } from '@/utils/visitUtils';

import { ReservationStatus } from '@/types/enums';

import { DataTable } from './DataTable';

function createReservationRows(data: ReservationWithVisits[]) {
  const statusWeightMap = new Map([
    [ReservationStatus.ACTIVE, 0],
    [ReservationStatus.TO_BE_CONFIRMED, 0],
    [ReservationStatus.CANCELLED, 2],
    [ReservationStatus.CLOSED, 3]
  ]);

  const rows = data.map((reservation) => {
    return {
      id: reservation.id,
      mainServiceName: getMainServiceForReservation(reservation)?.name,
      frequencyName: frequencyToDescriptionMap.get(reservation.frequency),
      firstVisitDate: displayDateWithHours(
        getVisitStartEndDates(reservation.visits[0]!).startDate
      ),
      upcomingVisitDate: getClosestDateFromNow(
        reservation.visits?.flatMap((visit) => visit?.visitParts[0]?.startDate)
      ),
      status: getReservationStatus(reservation),
      action: (
        <Button
          href={`/admin/reservations/${reservation.name}`}
          disabled={isAfter(new Date(), getReservationEndDate(reservation))}
        >
          Manage
        </Button>
      )
    };
  });

  rows.sort((a, b) => {
    const firstUpcomingVisitDate = a.upcomingVisitDate
      ? new Date(a.upcomingVisitDate).getTime()
      : Infinity;
    const secondUpcomingVisitDate = b.upcomingVisitDate
      ? new Date(b.upcomingVisitDate).getTime()
      : Infinity;

    return (
      (statusWeightMap.get(a.status) ?? -Infinity) -
        (statusWeightMap.get(b.status) ?? -Infinity) ||
      firstUpcomingVisitDate - secondUpcomingVisitDate
    );
  });

  return rows.map((row) => ({
    ...row,
    upcomingVisitDate: row.upcomingVisitDate
      ? displayDateWithHours(row.upcomingVisitDate)
      : 'No upcoming visit',
    status: <StatusIndicator perspective="client" status={row.status} />
  }));
}

interface ReservationTableProps {
  data: ReservationWithVisits[];
}

export const ReservationTable = ({ data }: ReservationTableProps) => {
  const columns = [
    'Id',
    'Reservation name',
    'Frequency',
    'First visit date',
    'Upcoming visit date',
    'Status',
    'Actions'
  ];

  return (
    <DataTable
      name="reservationTable"
      columns={columns}
      rows={createReservationRows(data)}
    />
  );
};
