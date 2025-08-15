import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { user } from '@/constants/queryKeys';

import { loginCSR } from '@/api/auth';
import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import type { ResponseError } from '@/api/errors/ResponseError';

import type {
  LoginErrorData,
  LoginSuccessData
} from '@timeslotter/validation-schemas/api/auth';
import {
  type LoginData,
  loginDataResolver
} from '@timeslotter/validation-schemas/forms/auth';

import { useSubdomainBase } from '../routes/useSubdomain';

interface useLoginProps {
  redirectOnSuccessTo?: string;
}

export const useLogin = ({ redirectOnSuccessTo }: useLoginProps) => {
  const router = useRouter();
  const { basePath } = useSubdomainBase();

  const queryClient = useQueryClient();

  const methods = useForm<LoginData>({ resolver: loginDataResolver });

  const { handleSubmit, setError } = methods;

  const mutation = useMutation<
    LoginSuccessData,
    ResponseError<LoginErrorData>,
    LoginData
  >({
    mutationFn: () =>
      clientRequestHandler(undefined, { baseURL: '/api' }).handle(
        loginCSR(methods.getValues())
      ),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: user });
      router.push(redirectOnSuccessTo ?? `${basePath}/`);
    },
    onError: (error) => {
      // need to throw an error or at least reject the promise
      if (error.data.affectedField) {
        setError(error.data.affectedField, { message: error.message });
        return;
      }
    }
  });

  const onSubmit = handleSubmit(async (values, e) => {
    e?.preventDefault();

    await toast.promise(mutation.mutateAsync(values), {
      loading: 'Loading...',
      success: 'Login success',
      error: 'Login failed'
    });
  });

  return { onSubmit, methods };
};
