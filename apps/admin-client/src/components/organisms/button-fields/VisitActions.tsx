'use client';

import { VisitDataContext } from '@/providers/VisitDataProvider';
import { useContext } from 'react';

import { getStatusFromVisitParts } from '@/utils/visitUtils';

import { ReservationStatus } from '@/types/enums';

import { CancelVisitButton } from '../dialogs/CancelVisitButton';
import { ChangeVisitDateButton } from '../dialogs/ChangeVisitDateButton';

export const VisitActions = () => {
  const { visitData } = useContext(VisitDataContext);

  const visitStatus = getStatusFromVisitParts(visitData?.visitParts ?? []);

  return (
    <>
      <ChangeVisitDateButton disabled={!visitData?.canDateBeChanged} />
      <CancelVisitButton
        disabled={
          !visitData ||
          [
            ReservationStatus.CANCELLED,
            ReservationStatus.CLOSED,
            ReservationStatus.UNKNOWN
          ].includes(visitStatus)
        }
      />
    </>
  );
};
