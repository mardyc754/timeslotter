'use client';

import { useMemo, useState } from 'react';

import { cn } from '@/lib/shadcn';

import type { ReservationWithExtendedVisits } from '@timeslotter/validation-schemas/api/reservation';

import { Checkbox } from '@/components/atoms/forms/Checkbox';
import { Heading3 } from '@/components/atoms/typography/headings/Heading3';
import { Dropdown } from '@/components/molecules/form-fields/Dropdown';

import {
  getServicesWithNumberOfUnitsFromReservation,
  getStatusFromVisitParts
} from '@/utils/visitUtils';

import { ReservationStatus } from '@/types/enums';

import { ReservationGeneralDetailsCard } from '../cards/ReservationGeneralDetailsCard';
import { ServiceCard } from '../cards/ServiceCard';
import { VisitTable } from './VisitTable';

interface ReservationDetailsProps {
  data: ReservationWithExtendedVisits;
  manageable?: boolean;
  withPayments?: boolean;
}

type VisitFilterOption = 'all' | 'upcoming' | 'past';

const visitFilterOptions = [
  { id: 'upcoming', name: 'Upcoming' },
  { id: 'all', name: 'All' },
  { id: 'past', name: 'Past' }
];

function filterVisits(
  visits: ReservationWithExtendedVisits['visits'],
  filterOption: VisitFilterOption
) {
  const now = new Date();

  switch (filterOption) {
    case 'all':
      return visits;
    case 'upcoming':
      return visits.filter(
        (visit) => new Date(visit.visitParts[0]!.startDate) > now
      );
    case 'past':
      return visits.filter(
        (visit) => new Date(visit.visitParts[0]!.startDate) < now
      );
  }
}

export const ReservationDetails = ({
  data,
  manageable = false,
  withPayments = false
}: ReservationDetailsProps) => {
  const [filterOption, setFilterOption] = useState(visitFilterOptions[0]!);
  const [showCancelled, setShowCancelled] = useState(false);

  const visits = useMemo(() => {
    const sortedVisits =
      filterVisits(data.visits, filterOption.id as VisitFilterOption) ?? [];

    sortedVisits.sort(
      (a, b) =>
        (new Date(a.visitParts[0]!.startDate).getTime() ?? -Infinity) -
        (new Date(b.visitParts[0]!.startDate).getTime() ?? -Infinity)
    );

    if (!showCancelled) {
      return sortedVisits.filter(
        (visit) =>
          getStatusFromVisitParts(visit.visitParts) !==
          ReservationStatus.CANCELLED
      );
    }

    return sortedVisits;
  }, [data.visits, filterOption, showCancelled]);

  const services = useMemo(() => data.services ?? [], [data.services]);

  return (
    <>
      {/* <div className={cn('flex flex-col-reverse gap-4 py-16 md:flex-row')}> */}
      <div className={cn('grid gap-4 py-16 md:grid-cols-2')}>
        <ReservationGeneralDetailsCard
          // className="grow"
          data={data}
          manageable={manageable}
        />
        <ServiceCard
          data={services}
          units={getServicesWithNumberOfUnitsFromReservation(data)}
        />
      </div>

      <div className="flex flex-col space-y-8">
        <div className="flex items-center justify-between">
          <Heading3>Visits</Heading3>
          <div className="flex space-x-4">
            <Checkbox
              name="showCancelled"
              caption={`Show cancelled visits`}
              onClick={() => {
                setShowCancelled((prev) => !prev);
              }}
            />
            <Dropdown
              onChange={setFilterOption}
              value={filterOption}
              options={visitFilterOptions}
            />
          </div>
        </div>
        <VisitTable
          data={{
            ...data,
            visits: visits
          }}
          manageable={manageable}
          withPayments={withPayments}
        />
      </div>
    </>
  );
};
