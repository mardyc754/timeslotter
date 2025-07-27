import { useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  LoginErrorData,
  LoginSuccessData
} from '@timeslotter/validation-schemas/api/auth';
import {
  type LoginData,
  loginDataResolver
} from '@timeslotter/validation-schemas/forms/auth';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { user } from '@/constants/queryKeys';

import { loginCSR } from '@/api/auth';
import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import type { ResponseError } from '@/api/errors/ResponseError';

interface useLoginProps {
  redirectOnSuccessTo?: string;
}

export const useLogin = ({ redirectOnSuccessTo }: useLoginProps) => {
  const router = useRouter();

  const queryClient = useQueryClient();

  const methods = useForm<LoginData>({ resolver: loginDataResolver });

  const { handleSubmit, setError } = methods;

  const mutation = useMutation<
    LoginSuccessData,
    ResponseError<LoginErrorData>,
    LoginData
  >({
    mutationFn: (data: LoginData) =>
      clientRequestHandler().handle(loginCSR(data)),
    onSuccess: () =>
      toast.promise(
        (async () => {
          await queryClient.invalidateQueries({ queryKey: user });
          router.push(redirectOnSuccessTo ?? '/admin');
        })(),
        {
          loading: 'Loading...',
          success: 'Login success',
          error: 'Login failed'
        }
      ),
    onError: (error) => {
      // need to throw an error or at least reject the promise
      if (error.data.affectedField) {
        setError(error.data.affectedField, { message: error.message });
        return;
      }
    }
  });

  const onSubmit = handleSubmit((values, e) => {
    e?.preventDefault();

    mutation.mutate(values);
  });

  return { onSubmit, methods };
};
