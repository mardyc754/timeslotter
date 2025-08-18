'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DialogFooter } from '@timeslotter/ui/components/ui/dialog';
import type { Reservation } from '@timeslotter/validation-schemas/api/reservation';
import toast from 'react-hot-toast';

import { reservation } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { confirmReservation } from '@/api/reservation';

import { useAuth } from '@/hooks/auth/useAuth';
import { useReservation } from '@/hooks/reservation/useReservation';

import { Button } from '@/components/atoms/buttons/Button';
import { Spinner } from '@/components/molecules/status-indicators/Spinner';

import { ReservationDetails } from '../tables/ReservationDetails';
import { DialogTriggerButton } from './DialogTriggerButton';

type ReservationDetailsButtonProps = {
  reservationName: Reservation['name'];
  disabled?: boolean;
};

export const ReservationDetailsButton = ({
  reservationName,
  disabled = false
}: ReservationDetailsButtonProps) => {
  const queryClient = useQueryClient();

  const { currentUser } = useAuth();

  const { data, isLoading, refetch } = useReservation(reservationName, {
    enabled: false
  });

  const mutation = useMutation({
    mutationFn: (userId: number) =>
      clientRequestHandler().handle(
        confirmReservation(reservationName, userId)
      ),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: reservation.all });
    },
    onError: (err) => {
      toast.error(err.message);
    }
  });

  return (
    <DialogTriggerButton
      disabled={disabled}
      className="h-full min-w-full lg:h-[unset] lg:min-w-[70vw]"
      buttonLabel="Details"
      dialogTitle="Reservation Details"
      onClick={async () => await refetch()}
    >
      {isLoading || !data ? (
        <Spinner caption="Loading reservation data..." />
      ) : (
        <div className="space-y-4 overflow-auto p-4 md:max-h-[60vh]">
          <ReservationDetails data={data} expandVisitDetails />
        </div>
      )}
      <DialogFooter>
        {/* {data && getReservationStatus(data) === Status.TO_BE_CONFIRMED && ( */}
        <Button onClick={() => currentUser && mutation.mutate(currentUser.id)}>
          Accept
        </Button>
        {/* )} */}
        {/* <Button color="danger">Reject</Button> */}
      </DialogFooter>
    </DialogTriggerButton>
  );
};
