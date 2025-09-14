import type { BaseSyntheticEvent } from 'react';
import { useForm } from 'react-hook-form';
import { useShallow } from 'zustand/react/shallow';

import { getAddress } from '@/api/address';
import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { ResponseError } from '@/api/errors/ResponseError';

import type { Address } from '@timeslotter/validation-schemas/api/address';
import {
  type ContactDetailsFormData,
  contactDetailsResolver
} from '@timeslotter/validation-schemas/forms/orderService';

import { useOrderServiceFormStore } from '@/stores/orderService/orderServiceFormStore';

type UseContactDetailsFormProps = {
  requireAddress?: boolean;
  onSuccess: (ev?: BaseSyntheticEvent) => void;
  createReservation?: (ev?: BaseSyntheticEvent) => Promise<void>;
};
export function useContactDetailsForm({
  requireAddress = false,
  onSuccess,
  createReservation
}: UseContactDetailsFormProps) {
  const { contactDetailsFormData } = useOrderServiceFormStore(
    useShallow((state) => ({
      contactDetailsFormData: state.contactDetailsFormData
    }))
  );

  const methods = useForm<ContactDetailsFormData>({
    resolver: contactDetailsResolver,
    defaultValues: contactDetailsFormData()
  });

  const {
    handleSubmit,
    formState: { errors },
    setError
  } = methods;

  const onSubmit = handleSubmit(async (data, e) => {
    e?.preventDefault();

    if (!requireAddress && !data.address) {
      await createReservation?.(e);
      onSuccess(e);
      return;
    }

    // the address data should be defined at this point
    await clientRequestHandler()
      .handle(
        getAddress({
          street: data.address?.street,
          postCode: data.address?.postCode,
          houseNumber: data.address?.houseNumber
        } as Omit<Address, 'id' | 'city'>)
      )
      .then(() => {
        onSuccess(e);
      })
      .catch((err) => {
        if (err instanceof ResponseError) {
          setError('address.postCode', { message: err.message });
        }
      });
  });

  return {
    methods,
    errors,
    onSubmit
  };
}
