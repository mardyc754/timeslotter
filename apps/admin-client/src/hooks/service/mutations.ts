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

      secondaryServices: {
        primaryServices: (data.primaryServices ?? [])
          .filter((service) => service.isPrimary)
          .map((service) => service.id),
        secondaryServices: (data.secondaryServices ?? [])
          .filter((service) => !service.isPrimary)
          .map((service) => service.id)
      },
      frequencies: frequencyValues.map((frequency) => frequency.value),
      serviceExtraRequirements:
        data.serviceExtraRequirements?.map(
          (extraRequirement) => extraRequirement.id
        ) ?? []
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
    Service,
    ResponseError<CreateServiceError>,
    ChangeServiceData
  >({
    mutationFn: (changedService: ChangeServiceData) =>
      // at this point tenantId should be defined
      clientRequestHandler({
        'x-tenant-id': tenantId ?? null
      }).handle(changeServiceData(data.id, changedService)),
    onSuccess: () => {
      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: service.all
          });
          onSuccess?.();
        })(),
        {
          loading: 'Changing service data...',
          success: 'Service data changed successfully',
          error: 'Failed to change service data'
        }
      );
    },
    onError: (error) => {
      // need to throw an error or at least reject the promise
      if (error.data.affectedField) {
        setError(error.data.affectedField, { message: error.message });
        return;
      }
    }
  });

  const onSubmit = handleSubmit(async (formData, e) => {
    e?.preventDefault();

    mutation.mutate(formData);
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

  const methods = useForm<CreateServiceData>({
    defaultValues: {
      secondaryServices: {
        primaryServices: (services ?? [])
          .filter((service) => service.isPrimary)
          .map((service) => service.id),
        secondaryServices: (services ?? [])
          .filter((service) => !service.isPrimary)
          .map((service) => service.id)
      },
      frequencies: frequencyValues.map((frequency) => frequency.value),
      serviceExtraRequirements: []
    },

    resolver: createServiceResolver
  });

  const {
    formState: { errors },
    handleSubmit,
    setError
  } = methods;

  const mutation = useMutation<
    Service,
    ResponseError<CreateServiceError>,
    CreateServiceData
  >({
    mutationFn: (data: CreateServiceData) =>
      clientRequestHandler({
        'x-tenant-id': tenantId ?? null
      }).handle(createService(data)),
    onSuccess: () => {
      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: service.all
          });
          onSuccess?.();
        })(),
        {
          loading: 'Creating service',
          success: 'Service created',
          error: 'Failed to create service'
        }
      );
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

  const onSubmit = handleSubmit(async (formData, e) => {
    e?.preventDefault();

    mutation.mutate(formData);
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
