'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { company } from '@/constants/queryKeys';

import { ResponseError } from '@/api/errors/ResponseError';
import { changeSmsGatewayConfig } from '@/api/smsNotification';

import { FullCompany } from '@/schemas/api/company';
import { BackendBasicErrorData } from '@/schemas/common';
import { SmsGatewayData, smsGatewayDataResolver } from '@/schemas/forms/sms';

import {
  PhoneNumberInput,
  Textfield
} from '@/components/molecules/form-fields';

import { FormCard } from '../layout/FormCard';

type SMSGatewayFormProps = {
  companyData: FullCompany;
};

export const SMSGatewayForm = ({ companyData }: SMSGatewayFormProps) => {
  const queryClient = useQueryClient();

  const methods = useForm<SmsGatewayData>({
    defaultValues: {
      ...companyData.smsGatewayConfig
    },
    resolver: smsGatewayDataResolver
  });

  const {
    handleSubmit,
    formState: { errors }
  } = methods;

  const mutation = useMutation<
    SmsGatewayData,
    ResponseError<BackendBasicErrorData>,
    SmsGatewayData
  >({
    mutationFn: (data: SmsGatewayData) =>
      changeSmsGatewayConfig(companyData.id, data),
    onSuccess: () => {
      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: company.all
          });
          // router.refresh();
        })(),
        {
          loading: 'Changing SMS Gateway settings...',
          success: 'SMS Gateway settings changed successfully',
          error: 'Failed to change SMS Gateway settings'
        }
      );
    },
    onError: (error) => {
      toast.error(error.message);
    }
  });

  return (
    <FormCard
      formId="smsGatewayForm"
      cardTitle="Configure SMS Gateway"
      methods={methods}
      onSubmit={handleSubmit((data, e) => {
        e?.preventDefault();

        mutation.mutate(data);
      })}
    >
      <Textfield
        type="password"
        label="Enter Account SID"
        name="accountSid"
        placeholder="Enter Account SID"
        errorLabel={errors.accountSid?.message}
      />
      <Textfield
        type="password"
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
