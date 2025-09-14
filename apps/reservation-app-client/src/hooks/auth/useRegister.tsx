import { useMutation, useQueryClient } from '@tanstack/react-query';
import { omit } from 'lodash';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { user } from '@/constants/queryKeys';

import { register } from '@/api/auth';
import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import type { ResponseError } from '@/api/errors/ResponseError';

import type {
  RegistrationErrorData,
  RegistrationSuccessData
} from '@timeslotter/validation-schemas/api/auth';
import {
  type ReservationAppRegistrationData,
  reservationAppRegistrationDataResolver
} from '@timeslotter/validation-schemas/forms/auth';

import { useSubdomainBase } from '../routes/useSubdomain';

interface useRegisterProps {
  redirectOnSuccessTo?: string;
}

export const useRegister = ({ redirectOnSuccessTo }: useRegisterProps) => {
  const router = useRouter();
  const { basePath } = useSubdomainBase();

  const queryClient = useQueryClient();

  const methods = useForm<ReservationAppRegistrationData>({
    resolver: reservationAppRegistrationDataResolver
  });

  const { handleSubmit, setError } = methods;

  const mutation = useMutation<
    RegistrationSuccessData,
    ResponseError<RegistrationErrorData>,
    Omit<ReservationAppRegistrationData, 'confirmPassword'>
  >({
    mutationFn: () =>
      clientRequestHandler().handle(register(methods.getValues())),
    onSuccess: () =>
      toast.promise(
        (async () => {
          await queryClient.invalidateQueries({ queryKey: user });
          router.push(redirectOnSuccessTo ?? `${basePath}/`);
        })(),
        {
          loading: 'Loading...',
          success: 'Registration successfull',
          error: 'Registration failed'
        }
      ),
    onError: (result) => {
      if (result.data.affectedField) {
        setError(result.data.affectedField, { message: result.message });
        return;
      }
    }
  });

  const onSubmit = handleSubmit((values, e) => {
    e?.preventDefault();

    const { password, confirmPassword } = values;

    if (password !== confirmPassword) {
      const doNotMatchMessage = 'Passwords do not match';
      setError('password', { message: doNotMatchMessage });
      setError('confirmPassword', { message: doNotMatchMessage });
      return;
    }

    mutation.mutate(omit(values, ['confirmPassword']));
  });

  return { onSubmit, methods };
};
