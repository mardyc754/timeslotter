import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Employee,
  EmployeeWithServices
} from '@timeslotter/validation-schemas/api/employee';
import { BackendBasicErrorData } from '@timeslotter/validation-schemas/common';
import {
  CreateEmployeeData,
  CreateEmployeeError,
  EmployeeChangeData,
  changeEmployeeDataResolver,
  createEmployeeResolver
} from '@timeslotter/validation-schemas/forms/admin';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { employee } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { changeEmployeeData, createEmployee } from '@/api/employee';
import { ResponseError } from '@/api/errors/ResponseError';

import { useAuth } from '../auth/useAuth';
import { useServices } from '../useServices';

type UseChangeEmployeeDataProps = {
  employeeData: EmployeeWithServices;
  onSuccess?: () => void;
};

type UseCreateEmployeeProps = {
  onSuccess?: () => void;
};

export const useChangeEmployeeData = ({
  employeeData,
  onSuccess
}: UseChangeEmployeeDataProps) => {
  const queryClient = useQueryClient();
  const { currentUser } = useAuth();
  const tenantId = currentUser?.company?.subdomain;

  const { services } = useServices();

  const methods = useForm<EmployeeChangeData>({
    defaultValues: {
      firstName: employeeData.firstName,
      lastName: employeeData.lastName,
      phone: employeeData.phone,
      // isAdmin: data.isAdmin,
      isAdmin: false,
      services: {
        primaryServices: employeeData.services
          .filter((service) => service.isPrimary)
          .map((service) => service.id),
        secondaryServices: employeeData.services
          .filter((service) => !service.isPrimary)
          .map((service) => service.id)
      }
    },

    resolver: changeEmployeeDataResolver
  });

  const {
    formState: { errors },
    handleSubmit
  } = methods;

  const mutation = useMutation<
    Employee,
    ResponseError<BackendBasicErrorData>,
    EmployeeChangeData
  >({
    mutationFn: (data: EmployeeChangeData) =>
      clientRequestHandler({
        'x-tenant-id': tenantId ?? null
      }).handle(changeEmployeeData(employeeData.id, data)),
    onSuccess: () => {
      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: employee.all
          });
          onSuccess?.();
        })(),
        {
          loading: 'Changing employee data',
          success: 'Employee data changed',
          error: 'Failed to change employee data'
        }
      );
    },
    onError: (error) => {
      toast.error(error.message);
    }
  });

  const onSubmit = handleSubmit((formData, e) => {
    e?.preventDefault();
    mutation.mutate(formData);
  });

  return {
    services,
    methods,
    errors,
    onSubmit,
    mutation
  };
};

export const useCreateEmployee = ({ onSuccess }: UseCreateEmployeeProps) => {
  const queryClient = useQueryClient();
  const { currentUser } = useAuth();
  const tenantId = currentUser?.company?.subdomain;

  const { services } = useServices();

  const methods = useForm<CreateEmployeeData>({
    defaultValues: {
      services: Object.fromEntries(
        (services ?? []).map((service) => [`${service.id}`, false])
      )
    },

    resolver: createEmployeeResolver
  });

  const {
    formState: { errors },
    handleSubmit,
    setError
  } = methods;

  const mutation = useMutation<
    Employee,
    ResponseError<CreateEmployeeError>,
    CreateEmployeeData
  >({
    mutationFn: (data: CreateEmployeeData) =>
      clientRequestHandler({
        'x-tenant-id': tenantId ?? null
      }).handle(createEmployee(data)),
    onSuccess: () => {
      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: employee.filters({ includeVisits: true })
          });
          onSuccess?.();
        })(),
        {
          loading: 'Creating employee',
          success: 'Employee created',
          error: 'Failed to create employee'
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

  const onSubmit = handleSubmit((formData, e) => {
    e?.preventDefault();
    mutation.mutate(formData);
  });

  return {
    services,
    methods,
    errors,
    onSubmit
  };
};
