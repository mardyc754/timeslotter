'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { type BaseSyntheticEvent, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useShallow } from 'zustand/react/shallow';

import { reservation } from '@/constants/queryKeys';

import { createReservation } from '@/api/reservation';

import { useOrderServiceFormStore } from '@/stores/orderService/orderServiceFormStore';
import { prepareVisitParts } from '@/stores/orderService/utils';

type OrderServiceFormSubmitProps = {
  onSuccess?: VoidFunction | undefined;
  resetFormOnSubmit?: boolean;
};
export function useOrderServiceFormSubmit(props?: OrderServiceFormSubmitProps) {
  const queryClient = useQueryClient();

  const {
    // reservation creation data
    frequency,
    fullStartDate,
    endDate,
    detergentsCost,
    address,
    clientData,
    services,
    resetOrderServiceForm,
    extraInfo,
    setReservation
  } = useOrderServiceFormStore(
    useShallow((state) => ({
      frequency: state.cleaningFrequencyDisplayData?.value,
      detergentsCost: state.detergentsCost,
      address: state.addressData,
      clientData: state.clientData,
      services: state.orderedServices,
      totalCost: state.totalCost,
      extraInfo: state.extraInfo,
      fullStartDate: state.fullStartDate,
      endDate: state.endDate,
      resetOrderServiceForm: state.resetOrderServiceForm,
      setReservation: state.setReservation
    }))
  );

  const router = useRouter();

  const mutation = useMutation({
    mutationFn: createReservation,
    onSuccess: async (data) => {
      setReservation(data);

      await queryClient.invalidateQueries({ queryKey: reservation.all });
      // router.push(`/order-service/success?reservationName=${data.name}`);

      if (props?.resetFormOnSubmit) {
        resetOrderServiceForm();
      }

      // useOrderServiceFormStore.persist.clearStorage();

      toast.dismiss();

      props?.onSuccess?.();
    },
    onError: (error) => {
      // router.push(`/order-service/error?message=${error.message}`);
      toast.dismiss();
      toast.error('Error creating reservation');
    }
  });

  useEffect(() => {
    if (mutation.status === 'pending') {
      toast.loading('Creating reservation...');
    }
  }, [mutation.status]);

  const onSubmit = (e?: BaseSyntheticEvent) => {
    e?.preventDefault();

    if (!frequency || !fullStartDate() || !endDate()) {
      return;
    }

    mutation.mutate({
      frequency: frequency,
      detergentsCost,
      visitParts: prepareVisitParts(services),
      bookerEmail: clientData.email,
      address,
      contactDetails: clientData,
      services: services
        .filter((service) => !!service)
        .map((service) => ({
          serviceId: service.id,
          isMainServiceForReservation: service.isMainServiceForReservation,
          unit: service.unit
        })),
      extraInfo
    });
  };

  return { onSubmit, clientData };
}
