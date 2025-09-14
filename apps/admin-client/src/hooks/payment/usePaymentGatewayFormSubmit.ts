'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { type FullCompany } from '@timeslotter/validation-schemas/api/company';
import { type BackendBasicErrorData } from '@timeslotter/validation-schemas/common';
import {
  type PaymentGatewayConfigData,
  paymentGatewayConfigResolver
} from '@timeslotter/validation-schemas/forms/payment';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { company } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { type ResponseError } from '@/api/errors/ResponseError';
import { changeStripeGatewayConfig } from '@/api/payment';

type StripeGatewayFormProps = {
  companyData: FullCompany;
};

export const usePaymentGatewayFormSubmit = ({
  companyData
}: StripeGatewayFormProps) => {
  const queryClient = useQueryClient();

  const methods = useForm<PaymentGatewayConfigData>({
    defaultValues: {
      stripePublishableKey:
        companyData.stripeGatewayConfig?.stripePublishableKey ?? '',
      stripeSecretKey: companyData.stripeGatewayConfig?.stripeSecretKey ?? '',
      stripeWebhookSecret:
        companyData.stripeGatewayConfig?.stripeWebhookSecret ?? ''
    },
    resolver: paymentGatewayConfigResolver
  });

  const mutation = useMutation<
    PaymentGatewayConfigData,
    ResponseError<BackendBasicErrorData>,
    PaymentGatewayConfigData
  >({
    mutationFn: (data: PaymentGatewayConfigData) =>
      clientRequestHandler({
        'x-tenant-id': companyData.subdomain // needed for connecting services to Stripe
      }).handle(changeStripeGatewayConfig(companyData.id, data)),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: company.all
      });
    },
    onError: (error) => {
      toast.error(error.message);
    }
  });

  const onSubmit = methods.handleSubmit(async (data, e) => {
    e?.preventDefault();
    await toast.promise(mutation.mutateAsync(data), {
      loading: 'Changing Payment Gateway settings...',
      success: 'Payment Gateway settings changed successfully',
      error: 'Failed to change Payment Gateway settings'
    });
  });

  return {
    methods,
    onSubmit
  };
};
