'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { company } from '@/constants/queryKeys';

import { changeEmailServerConfig } from '@/api/emailNotification';
import { ResponseError } from '@/api/errors/ResponseError';

import { FullCompany } from '@/schemas/api/company';
import { EmailServerConfig } from '@/schemas/api/emailNotification';
import { BackendBasicErrorData } from '@/schemas/common';
import {
  EmailServerData,
  emailServerDataResolver
} from '@/schemas/forms/email';

import { FormCheckbox } from '@/components/atoms/forms';
import { Textfield } from '@/components/molecules/form-fields';

import { FormCard } from '../layout/FormCard';

type EmailServerFormProps = {
  companyData: FullCompany;
};

export const EmailServerForm = ({ companyData }: EmailServerFormProps) => {
  const queryClient = useQueryClient();

  const methods = useForm<EmailServerData>({
    defaultValues: {
      ...companyData.emailServerConfig
    },
    resolver: emailServerDataResolver
  });

  const {
    handleSubmit,
    formState: { errors }
  } = methods;

  const mutation = useMutation<
    EmailServerConfig,
    ResponseError<BackendBasicErrorData>,
    EmailServerData
  >({
    mutationFn: (data: EmailServerData) =>
      changeEmailServerConfig(companyData.id, data), // TODO: make companyId dynamic
    onSuccess: () => {
      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: company.all
          });
          // router.refresh();
        })(),
        {
          loading: 'Changing email server settings...',
          success: 'Email server settings changed successfully',
          error: 'Failed to change email server settings'
        }
      );
    },
    onError: (error) => {
      toast.error(error.message);
    }
  });

  return (
    <FormCard
      formId="emailServerForm"
      cardTitle="Configure Email Server"
      methods={methods}
      onSubmit={handleSubmit((data, e) => {
        e?.preventDefault();
        mutation.mutate(data);
      })}
    >
      <Textfield
        label="Host"
        name="host"
        placeholder="Host"
        errorLabel={errors.host?.message}
      />
      <Textfield
        label="Port"
        name="port"
        defaultValue="587"
        inputMode="numeric"
        pattern="[0-9]*"
        placeholder="Port"
        errorLabel={errors.port?.message}
      />
      <FormCheckbox label="Secure" name="secure" caption="Use SSL" />
      <Textfield
        label="Username"
        name="authUser"
        placeholder="Username"
        errorLabel={errors.authUser?.message}
      />
      <Textfield
        label="Password"
        name="authPassword"
        type="password"
        placeholder="Password"
        errorLabel={errors.authPassword?.message}
      />
    </FormCard>
  );
};
