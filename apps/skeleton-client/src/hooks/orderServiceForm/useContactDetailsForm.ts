import type { BaseSyntheticEvent } from 'react';
import { useForm } from 'react-hook-form';
import { useShallow } from 'zustand/react/shallow';

import { getAddress } from '@/api/address';
import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { ResponseError } from '@/api/errors/ResponseError';

import {
  type ContactDetailsFormData,
  contactDetailsResolver
} from '@timeslotter/validation-schemas/forms/orderService';

import { useOrderServiceFormStore } from '@/stores/orderService/orderServiceFormStore';

type UseContactDetailsFormProps = {
  onSuccess: (ev?: BaseSyntheticEvent) => void;
};
export function useContactDetailsForm({
  onSuccess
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

    await clientRequestHandler()
      .handle(
        getAddress({
          street: data.street,
          postCode: data.postCode,
          houseNumber: data.houseNumber
        })
      )
      .then(() => {
        onSuccess(e);
      })
      .catch((err) => {
        if (err instanceof ResponseError) {
          setError('postCode', { message: err.message });
        }
      });
  });

  return {
    methods,
    errors,
    onSubmit
  };
}
