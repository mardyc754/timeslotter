import clsx from 'clsx';

import type { VisitPartWithEmployees } from '@timeslotter/validation-schemas/api/reservation';

import { LabeledTypography } from '@/components/atoms/typography/labeled-text/LabeledTypography';

import { convertToCamelCase } from '@/utils/stringUtils';
import { getVisitPartStatusDescription } from '@/utils/visitUtils';

import {
  displayDatesAsTimeslot,
  extractDateStringFromDate
} from '@timeslotter/date-utils';

interface VisitPartDetailsListProps {
  data: VisitPartWithEmployees;
}

export const VisitPartDetailsList = ({ data }: VisitPartDetailsListProps) => {
  const status = getVisitPartStatusDescription(data);

  const listedData = new Map([
    ['Date', extractDateStringFromDate(data.startDate)],
    ['Hours', displayDatesAsTimeslot(data.startDate, data.endDate)],
    ['Status', status?.label ?? '']
  ]);

  return (
    <>
      {Array.from(listedData).map(([key, value], index) => (
        <LabeledTypography
          label={key}
          value={value}
          contentDistribution="stretch"
          labelClasses="text-xl"
          valueClasses={clsx('text-2xl', key === 'Status' ? status?.style : '')}
          key={`SingleReservationData-${convertToCamelCase(key)}-${index}`}
        />
      ))}
    </>
  );
};
