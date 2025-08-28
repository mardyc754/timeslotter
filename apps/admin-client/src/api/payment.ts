import { type FullCompany } from '@timeslotter/validation-schemas/api/company';
import { basicError } from '@timeslotter/validation-schemas/common';
import {
  type PaymentGatewayConfigData,
  deletePaymentGatewayConfigSchema,
  paymentGatewayConfigSchema
} from '@timeslotter/validation-schemas/forms/payment';

import { RequestMethod } from './core/constants';

export const changeStripeGatewayConfig = (
  companyId: FullCompany['id'],
  data: PaymentGatewayConfigData
) => {
  return {
    path: `stripe-gateway-config/${companyId}`,
    method: RequestMethod.PUT,
    successSchema: paymentGatewayConfigSchema,
    errorSchema: basicError,
    data
  };
};

export const deleteStripeGatewayConfig = (companyId: FullCompany['id']) => {
  return {
    path: `stripe-gateway-config/${companyId}`,
    method: RequestMethod.DELETE,
    successSchema: deletePaymentGatewayConfigSchema,
    errorSchema: basicError
  };
};
