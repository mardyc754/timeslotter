'use client';

import { CompanyContext } from '@/providers/CompanyProvider';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { use } from 'react';
import toast from 'react-hot-toast';

import { reservation } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { cancelReservation } from '@/api/reservation';

import type { Reservation } from '@timeslotter/validation-schemas/api/reservation';

import { Button } from '@/components/atoms/buttons/Button';

import { DialogFooter } from '@timeslotter/ui/components/ui/dialog';

import {
  DialogTriggerButton,
  type DialogTriggerButtonProps
} from './DialogTriggerButton';

type CancelReservationButtonProps = {
  reservationName: Reservation['name'];
} & Omit<DialogTriggerButtonProps, 'buttonLabel' | 'children'>;

export const CancelReservationButton = ({
  reservationName,
  ...props
}: CancelReservationButtonProps) => {
  const queryClient = useQueryClient();

  const { companyData } = use(CompanyContext);
  const percentageToPayOnCancellation =
    companyData?.bookingRules?.percentageToPayOnCancellation ?? 100;
  const hoursWithoutFreeCancellation =
    companyData?.bookingRules?.hoursWithoutFreeCancellation ?? 0;

  const mutation = useMutation({
    mutationFn: (reservationName: Reservation['name']) =>
      clientRequestHandler().handle(cancelReservation(reservationName)),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: reservation.byName(reservationName)
      });
    },
    onError: (error) => {
      toast.error(error.message);
    }
  });

  return (
    <DialogTriggerButton
      {...props}
      dialogTitle="Confirm reservation cancellation"
      buttonLabel="Cancel reservation"
      color="danger"
      actions={[
        {
          children: 'Confirm',
          type: 'submit'
        }
      ]}
    >
      <p>
        {`If you cancel a reservation, you will be charged the 
        ${percentageToPayOnCancellation !== 100 ? `${percentageToPayOnCancellation}% of the ` : ''} 
        full price for ${percentageToPayOnCancellation === 100 ? 'cancelled' : ''} visits${
          hoursWithoutFreeCancellation
            ? ` scheduled within the next ${hoursWithoutFreeCancellation} hours. 
        You will not be charged for visits scheduled more than ${hoursWithoutFreeCancellation} hours from now.`
            : '.'
        }`}
      </p>
      <DialogFooter className="flex justify-end">
        <Button
          onClick={async () => {
            await toast.promise(mutation.mutateAsync(reservationName), {
              loading: 'Canceling reservation...',
              success: 'Reservation cancelled',
              error: 'Failed to cancel reservation'
            });
          }}
        >
          Confirm
        </Button>
      </DialogFooter>
    </DialogTriggerButton>
  );
};
