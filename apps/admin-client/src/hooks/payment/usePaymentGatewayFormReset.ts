'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { company } from '@/constants/queryKeys';

import { clientRequestHandler } from '@/api/core/clientRequestHandler';
import { ResponseError } from '@/api/errors/ResponseError';
import { deleteStripeGatewayConfig } from '@/api/payment';

import { FullCompany } from '@/schemas/api/company';
import { BackendBasicErrorData } from '@/schemas/common';
import { DeletePaymentGatewayConfigData } from '@/schemas/forms/payment';

type StripeGatewayFormProps = {
  companyData: FullCompany;
};

export const usePaymentGatewayFormReset = ({
  companyData
}: StripeGatewayFormProps) => {
  const queryClient = useQueryClient();

  const mutation = useMutation<
    DeletePaymentGatewayConfigData,
    ResponseError<BackendBasicErrorData>
  >({
    mutationFn: () =>
      clientRequestHandler({
        'x-tenant-id': companyData.subdomain // needed for connecting services to Stripe
      }).handle(deleteStripeGatewayConfig(companyData.id)),
    onSuccess: () => {
      return toast.promise(
        (async () => {
          await queryClient.invalidateQueries({
            queryKey: company.all
          });
        })(),
        {
          loading: 'Removing Payment Gateway settings...',
          success: 'Payment Gateway settings removed successfully',
          error: 'Failed to remove Payment Gateway settings'
        }
      );
    },
    onError: (error) => {
      toast.error(error.message);
    }
  });

  return {
    mutation
  };
};
