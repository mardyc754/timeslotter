import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Service } from '@timeslotter/validation-schemas/api/services';
import {
  ChangeServiceData,
  CreateServiceData,
  CreateServiceError,
  changeServiceDataResolver,
  createServiceResolver
} from '@timeslotter/validation-schemas/forms/service';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { frequencyValues } from '@/constants/mappings';
import { service } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { ResponseError } from '@/api/errors/ResponseError';
import { changeServiceData, createService } from '@/api/services';

import { Frequency } from '@/types/enums';

import { useAuth } from '../auth/useAuth';
import { useServiceExtraRequirements } from '../service-extra-requirements/queries';
import { useServices } from './queries';

type useChangeServiceDataProps = {
  data: Service;
  onSuccess?: () => void;
};

type useCreateServiceProps = {
  onSuccess?: () => void;
};

export const useChangeServiceData = ({
  data,
  onSuccess
}: useChangeServiceDataProps) => {
  const { currentUser } = useAuth();
  const tenantId = currentUser?.company?.subdomain;

  const queryClient = useQueryClient();

  const methods = useForm<ChangeServiceData>({
    defaultValues: {
      name: data.name,
      isPrimary: data.isPrimary,
      unit: {
        fullName: data.unit?.fullName ?? '',
        shortName: data.unit?.shortName ?? '',
        price: `${data.unit?.price ?? 0}`,
        duration: data.unit?.duration ?? 0
      },
      secondaryServices: (data.secondaryServices ?? []).map((service) => ({
        value: service.id,
        label: service.name
      })),
      frequencies:
        data.frequencies?.map((f) => ({
          value: f.value,
          label: f.name
        })) ?? [],
      serviceExtraRequirements:
        data.serviceExtraRequirements?.map((extraRequirement) => ({
          value: extraRequirement.id,
          label: extraRequirement.name
        })) ?? [],
      minCostIfPrimary: !data.minNumberOfUnitsIfPrimary
        ? (data.minCostIfPrimary ?? undefined)
        : undefined,
      minNumberOfUnitsIfPrimary: !data.minCostIfPrimary
        ? (data.minNumberOfUnitsIfPrimary ?? undefined)
        : undefined
    },
    resolver: changeServiceDataResolver
  });

  const {
    formState: { errors },
    handleSubmit,
    setError,
    watch
  } = methods;

  const mutation = useMutation<
    Omit<Service, 'defaultPriceId'>,
    ResponseError<CreateServiceError>,
    ChangeServiceData
  >({
    mutationFn: (changedService: ChangeServiceData) =>
      // at this point tenantId should be defined
      clientRequestHandler({
        'x-tenant-id': tenantId ?? null
      }).handle(changeServiceData(data.id, changedService)),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: service.all
      });

      onSuccess?.();
    },
    onError: (error) => {
      // need to throw an error or at least reject the promise
      if (error.data.affectedField) {
        setError(error.data.affectedField, { message: error.message });
        return;
      }
    }
  });

  const onSubmit = handleSubmit((formData, e) => {
    e?.preventDefault();

    toast.promise(mutation.mutateAsync(formData), {
      loading: 'Changing service data...',
      success: 'Service data changed successfully',
      error: 'Failed to change service data'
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

export const useCreateService = ({ onSuccess }: useCreateServiceProps) => {
  const queryClient = useQueryClient();
  const { currentUser } = useAuth();
  const tenantId = currentUser?.company?.subdomain;

  const { services } = useServices();
  const { servicesExtraRequirements } = useServiceExtraRequirements();

  const defaultFrequency = frequencyValues.find(
    (frequency) => frequency.value === Frequency.ONCE
  );

  const methods = useForm<CreateServiceData>({
    defaultValues: {
      frequencies: defaultFrequency
        ? [
            {
              value: defaultFrequency.value,
              label: defaultFrequency.name
            }
          ]
        : []
    },

    resolver: createServiceResolver
  });

  const {
    formState: { errors },
    handleSubmit,
    setError
  } = methods;

  const mutation = useMutation<
    Omit<Service, 'defaultPriceId'>,
    ResponseError<CreateServiceError>,
    CreateServiceData
  >({
    mutationFn: (data: CreateServiceData) =>
      clientRequestHandler({
        'x-tenant-id': tenantId ?? null
      }).handle(createService(data)),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: service.all
      });
      onSuccess?.();
    },
    onError: (error) => {
      console.error('Error creating service:', error);
      // need to throw an error or at least reject the promise
      if (error.data.affectedField) {
        setError(error.data.affectedField, { message: error.message });
        return;
      }
    }
  });

  const onSubmit = handleSubmit((formData, e) => {
    e?.preventDefault();

    toast.promise(mutation.mutateAsync(formData), {
      loading: 'Creating service...',
      success: 'Service created successfully!',
      error: 'Failed to create service'
    });
  });

  return {
    services,
    servicesExtraRequirements,
    methods,
    errors,
    onSubmit,
    isError: mutation.isError,
    error: mutation.error,
    isSuccess: mutation.isSuccess
  };
};
