import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { Frequency } from '@timeslotter/validation-schemas/api/frequency';
import { type BackendBasicErrorData } from '@timeslotter/validation-schemas/common';
import {
  type CreateOrChangeFrequencyData,
  createOrChangeFrequencyResolver
} from '@timeslotter/validation-schemas/forms/frequency';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import type { SetNonNullable } from 'type-fest';

import { frequency } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { type ResponseError } from '@/api/errors/ResponseError';
import { changeFrequencyData, createFrequency } from '@/api/frequencies';

import { useAuth } from '../auth/useAuth';

type useChangeFrequencyDataProps = {
  data: SetNonNullable<Frequency, 'reoccurrence' | 'reoccurrenceType'>;
  onSuccess?: () => void;
};

type useCreateServiceProps = {
  onSuccess?: () => void;
};

export const useChangeFrequencyData = ({
  data,
  onSuccess
}: useChangeFrequencyDataProps) => {
  const { currentUser } = useAuth();
  const tenantId = currentUser?.company?.subdomain;

  const queryClient = useQueryClient();

  const { id, ...changeData } = data;
  const methods = useForm<CreateOrChangeFrequencyData>({
    defaultValues: {
      ...changeData
    },
    resolver: createOrChangeFrequencyResolver
  });

  const {
    formState: { errors },
    handleSubmit,
    watch
  } = methods;

  const mutation = useMutation<
    Frequency,
    ResponseError<BackendBasicErrorData>,
    CreateOrChangeFrequencyData
  >({
    mutationFn: (changedFrequency: CreateOrChangeFrequencyData) =>
      // at this point tenantId should be defined
      clientRequestHandler({
        'x-tenant-id': tenantId ?? null
      }).handle(changeFrequencyData(id, changedFrequency)),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: frequency.all
      });
      onSuccess?.();
    },
    onError: (error) => {
      // eslint-disable-next-line no-console
      console.error(error);
    }
  });

  const onSubmit = handleSubmit(async (formData, e) => {
    e?.preventDefault();

    await toast.promise(mutation.mutateAsync(formData), {
      loading: 'Changing discount',
      success: 'Discount changed successfully',
      error: 'Failed to change discount'
    });
  });

  return {
    methods,
    errors,
    onSubmit,
    watch,
    isError: mutation.isError,
    error: mutation.error,
    isSuccess: mutation.isSuccess
  };
};

export const useCreateFrequency = ({ onSuccess }: useCreateServiceProps) => {
  const queryClient = useQueryClient();
  const { currentUser } = useAuth();
  const tenantId = currentUser?.company?.subdomain;

  const methods = useForm<CreateOrChangeFrequencyData>({
    resolver: createOrChangeFrequencyResolver
  });

  const {
    formState: { errors },
    handleSubmit
  } = methods;

  const mutation = useMutation<
    Frequency,
    ResponseError<BackendBasicErrorData>,
    CreateOrChangeFrequencyData
  >({
    mutationFn: (data: CreateOrChangeFrequencyData) =>
      clientRequestHandler({
        'x-tenant-id': tenantId ?? null
      }).handle(createFrequency(data)),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: frequency.all
      });
      onSuccess?.();
    },
    onError: (error) => {
      // need to throw an error or at least reject the promise
      toast.error(error.message);
    }
  });

  const onSubmit = handleSubmit(async (formData, e) => {
    e?.preventDefault();

    await toast.promise(mutation.mutateAsync(formData), {
      loading: 'Creating discount',
      success: 'Discount created successfully',
      error: 'Failed to create discount'
    });
  });

  return {
    methods,
    errors,
    onSubmit,
    isError: mutation.isError,
    error: mutation.error,
    isSuccess: mutation.isSuccess
  };
};
