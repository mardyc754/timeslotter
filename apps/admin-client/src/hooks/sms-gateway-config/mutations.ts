import { useMutation, useQueryClient } from '@tanstack/react-query';
import { type FullCompany } from '@timeslotter/validation-schemas/api/company';
import { type BackendBasicErrorData } from '@timeslotter/validation-schemas/common';
import {
  type SmsGatewayData,
  smsGatewayDataResolver
} from '@timeslotter/validation-schemas/forms/sms';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { company } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { type ResponseError } from '@/api/errors/ResponseError';
import { changeSmsGatewayConfig } from '@/api/smsNotification';

type UseChangeSmsGatewayConfigProps = {
  companyData: FullCompany;
};

export const useChangeSmsGatewayConfig = ({
  companyData
}: UseChangeSmsGatewayConfigProps) => {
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
      clientRequestHandler().handle(
        changeSmsGatewayConfig(companyData.id, data)
      ),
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

  const onSubmit = handleSubmit((formData, e) => {
    e?.preventDefault();
    mutation.mutate(formData);
  });

  return {
    methods,
    onSubmit,
    errors
  };
};
