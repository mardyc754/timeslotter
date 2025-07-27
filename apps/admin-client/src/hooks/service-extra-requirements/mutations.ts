import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Service,
  ServiceExtraRequirement
} from '@timeslotter/validation-schemas/api/services';
import { BackendBasicErrorData } from '@timeslotter/validation-schemas/common';
import {
  ChangeServiceData,
  CreateServiceData,
  CreateServiceError,
  changeServiceDataResolver,
  createServiceResolver
} from '@timeslotter/validation-schemas/forms/admin';
import {
  CreateServiceExtraRequirementData,
  changeServiceExtraRequirementResolver,
  createServiceExtraRequirementResolver
} from '@timeslotter/validation-schemas/forms/serviceExtraRequirement';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { frequencyValues } from '@/constants/mappings';
import { service, serviceExtraRequirement } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { ResponseError } from '@/api/errors/ResponseError';
import {
  changeServiceExtraRequirementData,
  createServiceExtraRequirement
} from '@/api/service-extra-requirements';
import { changeServiceData, createService } from '@/api/services';

import { useAuth } from '../auth/useAuth';

type useChangeServiceExtraRequirementDataProps = {
  data: ServiceExtraRequirement;
  onSuccess?: () => void;
};

type useCreateServiceProps = {
  onSuccess?: () => void;
};

export const useChangeServiceExtraRequirementData = ({
  data,
  onSuccess
}: useChangeServiceExtraRequirementDataProps) => {
  const { currentUser } = useAuth();
  const tenantId = currentUser?.company?.subdomain;

  const queryClient = useQueryClient();

  const { id, ...changeData } = data;
  const methods = useForm<CreateServiceExtraRequirementData>({
    defaultValues: {
      ...changeData
    },
    resolver: changeServiceExtraRequirementResolver
  });

  const {
    formState: { errors },
    handleSubmit,
    watch
  } = methods;

  const mutation = useMutation<
    ServiceExtraRequirement,
    ResponseError<BackendBasicErrorData>,
    CreateServiceExtraRequirementData
  >({
    mutationFn: (changedService: CreateServiceExtraRequirementData) =>
      // at this point tenantId should be defined
      clientRequestHandler({
        'x-tenant-id': tenantId ?? null
      }).handle(changeServiceExtraRequirementData(id, changedService)),
    onSuccess: () => {
      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: serviceExtraRequirement.all
          });
          onSuccess?.();
        })(),
        {
          loading: 'Changing service extra requirement data...',
          success: 'Service extra requirement data changed successfully',
          error: 'Failed to change service extra requirement data'
        }
      );
    },
    onError: (error) => {
      console.error(error);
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

export const useCreateServiceExtraRequirement = ({
  onSuccess
}: useCreateServiceProps) => {
  const queryClient = useQueryClient();
  const { currentUser } = useAuth();
  const tenantId = currentUser?.company?.subdomain;

  const methods = useForm<CreateServiceExtraRequirementData>({
    resolver: createServiceExtraRequirementResolver
  });

  const {
    formState: { errors },
    handleSubmit
  } = methods;

  const mutation = useMutation<
    ServiceExtraRequirement,
    ResponseError<BackendBasicErrorData>,
    CreateServiceExtraRequirementData
  >({
    mutationFn: (data: CreateServiceExtraRequirementData) =>
      clientRequestHandler({
        'x-tenant-id': tenantId ?? null
      }).handle(createServiceExtraRequirement(data)),
    onSuccess: () => {
      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: serviceExtraRequirement.all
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
      // need to throw an error or at least reject the promise
      toast.error(error.message);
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
    isError: mutation.isError,
    error: mutation.error,
    isSuccess: mutation.isSuccess
  };
};
