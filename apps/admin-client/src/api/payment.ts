import { Company } from '@/schemas/api/company';
import { basicError } from '@/schemas/common';
import {
  PaymentGatewayConfigData,
  paymentGatewayConfigSchema
} from '@/schemas/forms/payment';

import { handleFetchingData } from './handleFetchingData';

export const changeStripeGatewayConfig = async (
  companyId: Company['id'],
  data: PaymentGatewayConfigData
) => {
  return await handleFetchingData({
    path: `payments/stripe-gateway-config/${companyId}`,
    method: 'put',
    successSchema: paymentGatewayConfigSchema,
    errorSchema: basicError,
    data
  });
};
