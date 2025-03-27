'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';

import { Company } from '@/schemas/api/company';
import {
  EmailServerData,
  emailServerDataResolver
} from '@/schemas/forms/email';

import { Textfield } from '@/components/molecules/form-fields';

import { FormCard } from '../layout/FormCard';

type SMSServerFormProps = {
  companyData: Company;
};

export const SMSServerForm = ({ companyData }: SMSServerFormProps) => {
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

  // const mutation = useMutation<
  //   EmailServerConfig,
  //   ResponseError<BackendBasicErrorData>,
  //   EmailServerData
  // >({
  //   mutationFn: (data: EmailServerData) =>
  //     changeEmailServerConfig(companyData.id, data), // TODO: make companyId dynamic
  //   onSuccess: () => {
  //     return toast.promise(
  //       (async () => {
  //         await queryClient.invalidateQueries({
  //           queryKey: company.all
  //         });
  //         // router.refresh();
  //       })(),
  //       {
  //         loading: 'Changing email server settings...',
  //         success: 'Email server settings changed successfully',
  //         error: 'Failed to change email server settings'
  //       }
  //     );
  //   },
  //   onError: (error) => {
  //     toast.error(error.message);
  //   }
  // });

  return (
    <FormCard
      cardTitle="Configure SMS Gateway"
      methods={methods}
      onSubmit={handleSubmit((data, e) => {
        e?.preventDefault();

        // mutation.mutate(data);
      })}
    >
      <Textfield
        label="Enter API Key"
        name="apiKey"
        placeholder="Enter API Key"
        errorLabel={errors.host?.message}
      />
    </FormCard>
  );
};
