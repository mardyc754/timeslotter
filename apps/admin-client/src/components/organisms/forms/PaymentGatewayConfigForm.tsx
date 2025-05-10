'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { company } from '@/constants/queryKeys';

import { ResponseError } from '@/api/errors/ResponseError';
import { changeStripeGatewayConfig } from '@/api/payment';

import { Company } from '@/schemas/api/company';
import { BackendBasicErrorData } from '@/schemas/common';
import {
  PaymentGatewayConfigData,
  paymentGatewayConfigResolver
} from '@/schemas/forms/payment';

import { Textfield } from '@/components/molecules/form-fields';

import { FormCard } from '../layout/FormCard';

type SMSGatewayFormProps = {
  companyData: Company;
};

export const PaymentGatewayConfigForm = ({
  companyData
}: SMSGatewayFormProps) => {
  const queryClient = useQueryClient();

  const methods = useForm<PaymentGatewayConfigData>({
    defaultValues: {
      ...companyData.stripeGatewayConfig
    },
    resolver: paymentGatewayConfigResolver
  });

  const {
    handleSubmit,
    formState: { errors }
  } = methods;

  const mutation = useMutation<
    PaymentGatewayConfigData,
    ResponseError<BackendBasicErrorData>,
    PaymentGatewayConfigData
  >({
    mutationFn: (data: PaymentGatewayConfigData) =>
      changeStripeGatewayConfig(companyData.id, data),
    onSuccess: () => {
      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: company.all
          });
          // router.refresh();
        })(),
        {
          loading: 'Changing Payment Gateway settings...',
          success: 'Payment Gateway settings changed successfully',
          error: 'Failed to change Payment Gateway settings'
        }
      );
    },
    onError: (error) => {
      toast.error(error.message);
    }
  });

  return (
    <FormCard
      cardTitle="Configure Payment Gateway"
      methods={methods}
      onSubmit={handleSubmit((data, e) => {
        e?.preventDefault();
        mutation.mutate(data);
      })}
    >
      <Textfield
        label="Stripe Publishable Key"
        name="stripePublishableKey"
        placeholder="Enter Stripe Publishable Key"
        errorLabel={errors.stripePublishableKey?.message}
      />
      <Textfield
        label="Stripe Secret Key"
        name="stripeSecretKey"
        placeholder="Enter Stripe Secret Key"
        errorLabel={errors.stripeSecretKey?.message}
      />
    </FormCard>
  );
};
