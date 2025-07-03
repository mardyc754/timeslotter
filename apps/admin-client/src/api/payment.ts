import { FullCompany } from '@/schemas/api/company';
import { basicError } from '@/schemas/common';
import {
  PaymentGatewayConfigData,
  deletePaymentGatewayConfigSchema,
  paymentGatewayConfigSchema
} from '@/schemas/forms/payment';

import { handleFetchingData } from './handleFetchingData';

export const changeStripeGatewayConfig = async (
  companyId: FullCompany['id'],
  data: PaymentGatewayConfigData
) => {
  return await handleFetchingData({
    path: `stripe-gateway-config/${companyId}`,
    method: 'put',
    successSchema: paymentGatewayConfigSchema,
    errorSchema: basicError,
    data
  });
};

export const deleteStripeGatewayConfig = async (
  companyId: FullCompany['id']
) => {
  return await handleFetchingData({
    path: `stripe-gateway-config/${companyId}`,
    method: 'delete',
    successSchema: deletePaymentGatewayConfigSchema,
    errorSchema: basicError
  });
};
