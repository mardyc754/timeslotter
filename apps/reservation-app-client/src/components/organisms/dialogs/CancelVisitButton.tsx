'use client';

import { CompanyContext } from '@/providers/CompanyProvider';
import { VisitDataContext } from '@/providers/VisitDataProvider';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { use, useContext } from 'react';
import toast from 'react-hot-toast';

import { reservation, visit } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { cancelVisit } from '@/api/visit';

import type { Visit } from '@timeslotter/validation-schemas/api/reservation';

import { useAuth } from '@/hooks/auth/useAuth';

import { Button } from '@/components/atoms/buttons/Button';

import {
  displayDateWithHours,
  isAtLeastHoursBetween,
  isAtLeastOneDayBetween
} from '@timeslotter/date-utils';
import { DialogFooter } from '@timeslotter/ui/components/ui/dialog';

import {
  DialogTriggerButton,
  type DialogTriggerButtonProps
} from './DialogTriggerButton';

export const CancelVisitButton = (
  props: Omit<DialogTriggerButtonProps, 'buttonLabel' | 'children'>
) => {
  const queryClient = useQueryClient();
  const { currentUser } = useAuth();
  const { companyData } = use(CompanyContext);

  const { visitData, reservationName } = useContext(VisitDataContext);

  const visitStartDate = visitData?.visitParts[0]!.startDate;

  const mutation = useMutation({
    mutationFn: (visitId: Visit['id']) =>
      clientRequestHandler().handle(cancelVisit(visitId)),
    onSuccess: () => {
      if (!visitData) {
        return null;
      }

      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: reservation.byName(reservationName!)
          });

          await queryClient.invalidateQueries({
            queryKey: visit.detail(visitData.id)
          });

          await queryClient.invalidateQueries({
            queryKey: visit.client(currentUser!.id)
          });
        })(),
        {
          loading: 'Canceling visit...',
          success: 'Visit cancelled',
          error: 'Failed to cancel visit'
        }
      );
    },
    onError: (error) => {
      toast.error(error.message);
    }
  });

  return (
    <DialogTriggerButton
      {...props}
      dialogTitle="Confirm visit cancellation"
      buttonLabel="Cancel visit"
      color="danger"
      actions={[
        {
          children: 'Confirm',
          type: 'submit'
        }
      ]}
      className="w-full max-w-lg"
    >
      {(companyData?.bookingRules?.hoursWithoutFreeCancellation ?? 0) > 0 && (
        <p>{`The start date of this visit is ${displayDateWithHours(
          visitStartDate
        )}.`}</p>
      )}

      <p>
        {`${
          isAtLeastHoursBetween(
            visitStartDate,
            Date.now(),
            companyData?.bookingRules?.hoursWithoutFreeCancellation ?? 0
          )
            ? 'You can cancel visit for free.'
            : `You will be charged the ${companyData?.bookingRules?.percentageToPayOnCancellation ?? 0}% of the visit cost`
        }`}
      </p>
      {(companyData?.bookingRules?.hoursWithoutFreeCancellation ?? 0) > 0 && (
        <p className="text-xs">
          {`Remember, that you can cancel visit for free up to ${companyData?.bookingRules?.hoursWithoutFreeCancellation ?? 0} hours before the
        visit. After that time, you will be charged the ${companyData?.bookingRules?.percentageToPayOnCancellation ?? 0}% of the full amount.`}
        </p>
      )}

      <DialogFooter className="flex justify-end">
        <Button
          onClick={() =>
            visitData ? mutation.mutate(visitData.id) : undefined
          }
        >
          Confirm
        </Button>
      </DialogFooter>
    </DialogTriggerButton>
  );
};
