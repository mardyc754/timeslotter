'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { FormProvider, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { user as userQueryKey } from '@/constants/queryKeys';

import { changeCurrentUserData } from '@/api/auth';
import { clientRequestHandler } from '@/api/core/clientRequestHandler';

import {
  type ChangeUserData,
  changeUserDataResolver
} from '@timeslotter/validation-schemas/forms/auth';

import { useAuth } from '@/hooks/auth/useAuth';

import { Button } from '@/components/atoms/buttons/Button';
import { PhoneNumberInput } from '@/components/molecules/form-fields/PhoneNumberInput';
import { Textfield } from '@/components/molecules/form-fields/Textfield';

export const ChangeUserDataForm = () => {
  const queryClient = useQueryClient();
  const { currentUser } = useAuth();

  const methods = useForm<ChangeUserData>({
    defaultValues: {
      firstName: currentUser?.firstName ?? '',
      lastName: currentUser?.lastName ?? '',
      phone: currentUser?.phone ?? ''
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

  return (
    <FormProvider {...methods}>
      <form
        className="grid max-w-sm grid-rows-4 items-start space-y-1 p-4"
        onSubmit={handleSubmit((data, e) => {
          e?.preventDefault();
          mutation.mutate(data);
        })}
      >
        <Textfield
          name="firstName"
          label="First name"
          className="border-input rounded-md border-2"
          errorLabel={errors.firstName?.message}
        />
        <Textfield
          name="lastName"
          label="Last name"
          className="border-input rounded-md border-2"
          errorLabel={errors.lastName?.message}
        />
        <PhoneNumberInput
          name="phone"
          label="Phone number"
          className="border-input rounded-md border-2"
          errorLabel={errors.phone?.message}
        />
        <div className="py-4">
          <Button type="submit" disabled={isSubmitting} className="w-24">
            Save
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};
