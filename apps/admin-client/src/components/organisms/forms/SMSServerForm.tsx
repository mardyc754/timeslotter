'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';

import { Company } from '@/schemas/api/company';
import { SmsGatewayData, smsGatewayDataResolver } from '@/schemas/forms/sms';

import {
  PhoneNumberInput,
  Textfield
} from '@/components/molecules/form-fields';

import { FormCard } from '../layout/FormCard';

type SMSServerFormProps = {
  companyData: Company;
};

export const SMSServerForm = ({ companyData }: SMSServerFormProps) => {
  const queryClient = useQueryClient();

  const methods = useForm<SmsGatewayData>({
    // defaultValues: {
    //   ...companyData.emailServerConfig
    // },
    resolver: smsGatewayDataResolver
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
        label="Enter Account SID"
        name="accountSid"
        placeholder="Enter Account SID"
        errorLabel={errors.accountSid?.message}
      />
      <Textfield
        label="Enter Auth Token"
        name="authToken"
        placeholder="Enter Auth Token"
        errorLabel={errors.authToken?.message}
      />
      <PhoneNumberInput
        label="Enter From Number"
        name="from"
        placeholder="Enter From Number"
        errorLabel={errors.from?.message}
      />
    </FormCard>
  );
};
