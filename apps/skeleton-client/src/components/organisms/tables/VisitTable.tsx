import { VisitDataContext } from '@/providers/VisitDataProvider';
import * as React from 'react';

import { paymentStatusMap } from '@/constants/mappings';

import type { ReservationWithExtendedVisits } from '@timeslotter/validation-schemas/api/reservation';

import { StatusIndicator } from '@/components/atoms/typography/StatusIndicator';

import { getVisitStartEndDates } from '@/utils/visitUtils';

import { PaymentStatus } from '@/types/enums';

import {
  displayDatesAsTimeslot,
  extractDateStringFromDate
} from '@timeslotter/date-utils';

import { PayForVisitDialog } from '../dialogs/PayForVisitDialog';
import { VisitActionsDropdown } from '../dropdowns/VisitActionsDropdown';
import { AssignedEmployeesList } from '../mixed/AssignedEmployeesList';
import { DataTable } from './DataTable';

function createVisitRows(
  data: ReservationWithExtendedVisits,
  manageable = false,
  withPayments = false
) {
  const rows = data.visits.map((visit) => {
    const { startDate, endDate } = getVisitStartEndDates(visit);

    return {
      id: visit.id,
      date: extractDateStringFromDate(startDate),
      hour: displayDatesAsTimeslot(startDate, endDate),
      // detergentsIncluded:
      //   visit.detergentsCost && visit.detergentsCost > 0 ? 'Yes' : 'No',
      cost: visit.payment.amount
        ? `${visit.payment.amount.toFixed(2)} PLN`
        : 'N/A',
      assignedEmployees: <AssignedEmployeesList data={visit} />,
      extraData:
        visit.payment.serviceExtraRequirementPayments.length > 0 ? (
          <ul className="list-inside list-disc">
            {visit.payment.serviceExtraRequirementPayments.map(
              (requirement) => (
                <li key={`VisitExtraReq-${requirement.id}-${visit.id}`}>
                  {requirement.name}{' '}
                  {requirement.unitPrice
                    ? `(+${requirement.unitPrice.toFixed(2)} PLN)`
                    : ''}
                </li>
              )
            )}
          </ul>
        ) : (
          'None'
        ),
      ...(withPayments && {
        paymentStatus:
          (visit.payment.status as PaymentStatus) === PaymentStatus.NOT_PAID &&
          manageable ? (
            <VisitDataContext.Provider
              value={{
                visitData: visit,
                reservationName: data.name,
                stripeCouponId: data.stripeCouponId,
                services: data.services
              }}
            >
              <PayForVisitDialog />
            </VisitDataContext.Provider>
          ) : (
            <StatusIndicator
              statusSource={paymentStatusMap}
              status={visit.payment.status}
            />
          )
      }),
      ...(manageable && {
        action: (
          <VisitDataContext.Provider
            value={{
              visitData: visit,
              reservationName: data.name,
              services: data.services,
              stripeCouponId: data.stripeCouponId
            }}
          >
            <VisitActionsDropdown />
          </VisitDataContext.Provider>
        )
      })
    };
  });

  rows.sort((a, b) => {
    const firstDate = new Date(a.date).getTime();
    const secondDate = new Date(b.date).getTime();
    return firstDate - secondDate;
  });

  return rows;
}

interface VisitTableProps {
  data: ReservationWithExtendedVisits;
  manageable?: boolean;
  withPayments?: boolean;
}

export const VisitTable = ({
  data,
  manageable = false,
  withPayments = false
}: VisitTableProps) => {
  const columns = [
    'Id',
    'Date',
    'Hour',
    // 'Detergents included',
    'Cost',
    'Assigned employees',
    'Extra data'
  ];

  if (withPayments) {
    columns.push('Payment status');
  }

  if (manageable) {
    columns.push('Action');
  }

  return (
    <DataTable
      rowsPerPage={Math.min(data.visits.length, 5)}
      name="visitTable"
      columns={columns}
      rows={createVisitRows(data, manageable, withPayments)}
    />
  );
};
