import clsx from 'clsx';

import type { VisitWithEmployees } from '@timeslotter/validation-schemas/api/reservation';

import { LabeledTypography } from '@/components/atoms/typography/labeled-text/LabeledTypography';

import { convertToCamelCase } from '@/utils/stringUtils';
import {
  getPaymentStatusDescription,
  getVisitCost,
  getVisitStatusDescription
} from '@/utils/visitUtils';

interface VisitDetailsListProps {
  data: VisitWithEmployees;
}

export const VisitDetailsList = ({ data }: VisitDetailsListProps) => {
  const status = getVisitStatusDescription(data);
  const paymentStatus = getPaymentStatusDescription(data);

  const visitData = new Map([
    ['Status', status?.label ?? ''],
    ['Payment status', paymentStatus?.label ?? ''],
    // [
    //   'Detergents included',
    //   data.detergentsCost && data.detergentsCost > 0 ? 'Yes' : 'No'
    // ],
    ['Cost', `${getVisitCost(data).toFixed(2)} PLN`]
  ]);

  return (
    <>
      {Array.from(visitData).map(([key, value], index) => (
        <LabeledTypography
          label={key}
          value={value}
          contentDistribution="stretch"
          labelClasses="text-xl"
          // valueClasses={clsx('text-2xl', key === 'Status' ? status?.style : '')}
          valueClasses={clsx(
            'text-2xl',
            key === 'Status' ? status?.style : '',
            key === 'Payment status' ? paymentStatus?.style : ''
          )}
          key={`SingleReservationData-${convertToCamelCase(key)}-${index}`}
        />
      ))}
    </>
  );
};
