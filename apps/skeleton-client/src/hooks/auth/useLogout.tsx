import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

import { user } from '@/constants/queryKeys';

import { logoutCSR } from '@/api/auth';
import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import type { ResponseError } from '@/api/errors/ResponseError';

import type { LogoutSuccessData } from '@timeslotter/validation-schemas/api/auth';
import type { BackendBasicErrorData } from '@timeslotter/validation-schemas/common';

import { useOrderServiceFormStore } from '@/stores/orderService/orderServiceFormStore';

import { useSubdomainBase } from '../routes/useSubdomain';

export const useLogout = () => {
  const router = useRouter();
  const { basePath } = useSubdomainBase();

  const queryClient = useQueryClient();

  const { resetOrderServiceForm } = useOrderServiceFormStore();

  const mutation = useMutation<
    LogoutSuccessData,
    ResponseError<BackendBasicErrorData>
  >({
    mutationFn: () =>
      clientRequestHandler(undefined, { baseURL: '/api' }).handle(logoutCSR()),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: user });

      resetOrderServiceForm();
      // useOrderServiceFormStore.persist.clearStorage();

      router.push(`${basePath}/`);
    }
  });

  const logoutFn = async () =>
    await toast.promise(mutation.mutateAsync(), {
      loading: 'Logging out...',
      success: 'Logout success',
      error: 'Logout failed'
    });

  return { logout: logoutFn };
};
