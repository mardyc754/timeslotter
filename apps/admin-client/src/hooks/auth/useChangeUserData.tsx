import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  type ChangeUserData,
  changeUserDataResolver
} from '@timeslotter/validation-schemas/forms/auth';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { user as userQueryKey } from '@/constants/queryKeys';

import { changeCurrentUserData } from '@/api/auth';
import { clientRequestHandler } from '@/api/core/clientRequestHandler';

import { useAuth } from '@/hooks/auth/useAuth';

type UseChangeUserDataProps = {
  initialData?: ChangeUserData;
};

export const useChangeUserData = ({ initialData }: UseChangeUserDataProps) => {
  const queryClient = useQueryClient();
  const { currentUser } = useAuth();

  const methods = useForm<ChangeUserData>({
    defaultValues: {
      firstName: currentUser?.firstName ?? initialData?.firstName ?? '',
      lastName: currentUser?.lastName ?? initialData?.lastName ?? '',
      phone: currentUser?.phone ?? initialData?.phone ?? ''
    },
    resolver: changeUserDataResolver
  });

  const {
    formState: { errors, isSubmitting },
    handleSubmit
  } = methods;

  const mutation = useMutation({
    mutationFn: (data: ChangeUserData) => {
      if (!currentUser) {
        throw new Error('User not found');
      }
      return clientRequestHandler().handle(changeCurrentUserData(data));
    },
    onSuccess: () => {
      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: userQueryKey
          });
        })(),
        {
          loading: 'Changing user data',
          success: 'User data changed successfully',
          error: 'Failed to change user data'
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
    methods,
    onSubmit,
    errors,
    isSubmitting
  };
};
