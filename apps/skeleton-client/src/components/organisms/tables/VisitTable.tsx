import { VisitDataContext } from '@/providers/VisitDataProvider';
import * as React from 'react';

import { paymentStatusMap, reservationStatusMap } from '@/constants/mappings';

import type { ReservationWithExtendedVisits } from '@/schemas/api/reservation';

import { StatusIndicator } from '@/components/atoms/typography';

import {
  getStatusFromVisitParts,
  getVisitStartEndDates
} from '@/utils/visitUtils';

import {
  displayDatesAsTimeslot,
  extractDateStringFromDate
} from '@timeslotter/date-utils';

import { VisitActionsDropdown } from '../dropdowns/VisitActionsDropdown';
import { AssignedEmployeesList } from '../mixed/AssignedEmployeesList';
import DataTable from './DataTable';

function createVisitRows(data: ReservationWithExtendedVisits) {
  const rows = data.visits.map((visit) => {
    const { startDate, endDate } = getVisitStartEndDates(visit);
    const visitStatus = getStatusFromVisitParts(visit.visitParts);

    return {
      id: visit.id,
      date: extractDateStringFromDate(startDate),
      hour: displayDatesAsTimeslot(startDate, endDate),
      detergentsIncluded:
        visit.detergentsCost && visit.detergentsCost > 0 ? 'Yes' : 'No',
      cost: visit.payment.amount
        ? `${visit.payment.amount.toFixed(2)} PLN`
        : 'N/A',
      // assignedEmployees: visit.employees,
      status: visitStatus,
      paymentStatus: visit.payment.status,
      assignedEmployees: <AssignedEmployeesList data={visit} />,
      action: (
        <VisitDataContext.Provider
          value={{
            visitData: visit,
            reservationName: data.name,
            services: data.services
          }}
        >
          <VisitActionsDropdown />
        </VisitDataContext.Provider>
      )
    };
  });

  rows.sort((a, b) => {
    const firstDate = new Date(a.date).getTime();
    const secondDate = new Date(b.date).getTime();
    return firstDate - secondDate;
  });

  return rows.map((row) => ({
    ...row,
    status: (
      <StatusIndicator
        statusSource={reservationStatusMap}
        status={row.status}
      />
    ),
    paymentStatus: (
      <StatusIndicator
        statusSource={paymentStatusMap}
        status={row.paymentStatus}
      />
    )
  }));
}

interface VisitTableProps {
  data: ReservationWithExtendedVisits;
}

const VisitTable = ({ data }: VisitTableProps) => {
  const columns = [
    'Id',
    'Date',
    'Hour',
    'Detergents included',
    'Cost',
    'Status',
    'Payment status',
    'Assigned employees',
    'Actions'
  ];

  return (
    <DataTable
      rowsPerPage={data.visits.length}
      name="visitTable"
      columns={columns}
      rows={createVisitRows(data)}
    />
  );
};

export default VisitTable;
