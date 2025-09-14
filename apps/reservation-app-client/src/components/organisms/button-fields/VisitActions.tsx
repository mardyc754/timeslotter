'use client';

import { CompanyContext } from '@/providers/CompanyProvider';
import { VisitDataContext } from '@/providers/VisitDataProvider';
import { use, useContext } from 'react';

import { getPaymentStatus, getStatusFromVisitParts } from '@/utils/visitUtils';

import { PaymentStatus, ReservationStatus } from '@/types/enums';

import { CancelVisitButton } from '../dialogs/CancelVisitButton';
import { ChangeVisitDateButton } from '../dialogs/ChangeVisitDateButton';
import { PayForVisitDialog } from '../dialogs/PayForVisitDialog';

export const VisitActions = () => {
  const { visitData } = useContext(VisitDataContext);

  const { companyData } = use(CompanyContext);
  const hasPaymentGateway = companyData?.hasPaymentGateway ?? false;

  const visitStatus = getStatusFromVisitParts(visitData?.visitParts ?? []);
  const paymentStatus = visitData
    ? getPaymentStatus(visitData)
    : PaymentStatus.UNKNOWN;

  const canChangeVisitData =
    !!visitData &&
    ![
      ReservationStatus.CANCELLED,
      ReservationStatus.CLOSED,
      ReservationStatus.UNKNOWN
    ].includes(visitStatus);

  return (
    <>
      <ChangeVisitDateButton disabled={!visitData?.canDateBeChanged} />
      <CancelVisitButton disabled={canChangeVisitData} />
      {hasPaymentGateway &&
        paymentStatus !== PaymentStatus.PAID &&
        canChangeVisitData && <PayForVisitDialog />}
    </>
  );
};
