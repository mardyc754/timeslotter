'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { type BaseSyntheticEvent, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useShallow } from 'zustand/react/shallow';

import { reservation } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { createReservation } from '@/api/reservation';

import type { Address } from '@timeslotter/validation-schemas/api/address';
import type { ReservationCreationData } from '@timeslotter/validation-schemas/forms/orderService';

import { useOrderServiceFormStore } from '@/stores/orderService/orderServiceFormStore';
import { prepareVisitParts } from '@/stores/orderService/utils';

import { useSubdomainBase } from '../routes/useSubdomain';

type OrderServiceFormSubmitProps = {
  onSuccess?: VoidFunction | undefined;
  resetFormOnSubmit?: boolean;
  redirectOnSubmit?: boolean;
};
export function useOrderServiceFormSubmit(props?: OrderServiceFormSubmitProps) {
  const queryClient = useQueryClient();
  const { basePath } = useSubdomainBase();

  const {
    // reservation creation data
    frequency,
    fullStartDate,
    endDate,
    // detergentsCost,
    address,
    clientData,
    services,
    resetOrderServiceForm,
    extraInfo,
    setReservation,
    serviceExtraRequirements
  } = useOrderServiceFormStore(
    useShallow((state) => ({
      frequency: state.frequencyDisplayData?.id,
      address: state.addressData,
      clientData: state.clientData,
      services: state.orderedServices,
      totalCost: state.totalCost,
      extraInfo: state.extraInfo,
      serviceExtraRequirements: state.serviceExtraRequirements,
      fullStartDate: state.fullStartDate,
      endDate: state.endDate,
      resetOrderServiceForm: state.resetOrderServiceForm,
      setReservation: state.setReservation,
      frequencyDisplayData: state.frequencyDisplayData
    }))
  );

  const router = useRouter();

  const mutation = useMutation({
    mutationFn: (data: ReservationCreationData) =>
      clientRequestHandler().handle(createReservation(data)),
    onSuccess: async (data) => {
      setReservation(data);

      await queryClient.invalidateQueries({ queryKey: reservation.all });

      if (props?.resetFormOnSubmit) {
        resetOrderServiceForm();
      }

      if (props?.redirectOnSubmit) {
        router.push(
          `${basePath}/order-service/success?reservationName=${data.name}`
        );
        // useOrderServiceFormStore.persist.clearStorage();
      }

      toast.dismiss();

      props?.onSuccess?.();
    },
    onError: (error) => {
      if (props?.redirectOnSubmit) {
        router.push(`${basePath}/order-service/error?message=${error.message}`);
      }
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
      frequency,
      serviceExtraRequirements,
      visitParts: prepareVisitParts(services),
      bookerEmail: clientData.email,
      address: address as Omit<Address, 'id'> | null,
      contactDetails: clientData,
      services: services
        .filter((service) => !!service)
        .map((service) => ({
          serviceId: service.id,
          isMainServiceForReservation: service.isMainServiceForReservation,
          unit: service.unit,
          defaultPriceId: service.defaultPriceId
        })),
      extraInfo
    });
  };

  return { onSubmit, clientData };
}
