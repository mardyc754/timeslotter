'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { FullCompany } from '@timeslotter/validation-schemas/api/company';
import { BackendBasicErrorData } from '@timeslotter/validation-schemas/common';
import {
  PaymentGatewayConfigData,
  paymentGatewayConfigResolver
} from '@timeslotter/validation-schemas/forms/payment';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

import { company } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { ResponseError } from '@/api/errors/ResponseError';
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
      ...companyData.stripeGatewayConfig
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
    onSuccess: () => {
      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: company.all
          });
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

  return {
    methods,
    onSubmit: methods.handleSubmit((data, e) => {
      e?.preventDefault();
      mutation.mutate(data);
    })
  };
};
