'use client';

import * as React from 'react';

import {
  employeeReservationStatusMap,
  frequencyToDescriptionMap
} from '@/constants/mappings';

import type { Employee } from '@timeslotter/validation-schemas/api/employee';
import type { EmployeeReservation } from '@timeslotter/validation-schemas/api/reservation';

import { useEmployeeVisits } from '@/hooks/employee/useEmployeeVisits';

import { StatusIndicator } from '@/components/atoms/typography/StatusIndicator';

import {
  getMainServiceForReservation,
  getReservationStatus
} from '@/utils/reservationUtils';
import { getVisitStartEndDates } from '@/utils/visitUtils';

import { ReservationStatus } from '@/types/enums';

import {
  displayDateWithHours,
  getClosestDateFromNow
} from '@timeslotter/date-utils';

import { ReservationDetailsButton } from '../dialogs/ReservationDetailsButton';
import { DataTable } from './DataTable';

function createReservationRows(data: EmployeeReservation[]) {
  const statusWeightMap = new Map([
    [ReservationStatus.TO_BE_CONFIRMED, 0],
    [ReservationStatus.ACTIVE, 1],
    [ReservationStatus.CANCELLED, 2],
    [ReservationStatus.CLOSED, 3]
  ]);

  const rows = data.map((reservation) => {
    const status = getReservationStatus(reservation);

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
      status,
      action: <ReservationDetailsButton reservationName={reservation.name} />
    };
  });

  rows.sort((a, b) => {
    const firstUpcomingVisitDate = a.upcomingVisitDate
      ? new Date(a.upcomingVisitDate.toString()).getTime()
      : Infinity;
    const secondUpcomingVisitDate = b.upcomingVisitDate
      ? new Date(b.upcomingVisitDate.toString()).getTime()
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
    status: (
      <StatusIndicator
        statusSource={employeeReservationStatusMap}
        status={row.status}
      />
    )
  }));
}

interface ReservationTableProps {
  employeeId: Employee['id'];
}

export const EmployeeReservationTable = ({
  employeeId
}: ReservationTableProps) => {
  const columns = [
    'Id',
    'Reservation name',
    'Frequency',
    'First visit date',
    'Upcoming visit date',
    'Status',
    'Actions'
  ];

  const { reservationList } = useEmployeeVisits({
    employeeId
  });

  return (
    <DataTable
      name="reservationTable"
      columns={columns}
      rows={createReservationRows(reservationList ?? [])}
    />
  );
};
