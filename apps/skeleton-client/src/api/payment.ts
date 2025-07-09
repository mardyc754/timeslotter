import type { Company } from '@/schemas/api/company';
import {
  createCheckoutSessionSchema,
  publishableKeySchema,
  sessionStatusSchema
} from '@/schemas/api/payment';
import type { CreatedVisit } from '@/schemas/api/reservation';
import { basicError } from '@/schemas/common';

import { RequestMethod } from './core/constants';

export const createCheckoutSession = (visits: CreatedVisit[]) => {
  return {
    path: `/payments/create-checkout-session`,
    method: RequestMethod.POST,
    successSchema: createCheckoutSessionSchema,
    errorSchema: basicError,
    data: { visits }
  };
};

export const getSessionStatus = (
  sessionId: string,
  companyId: Company['id']
) => {
  return {
    path: `/payments/session-status/${companyId}?sessionId=${sessionId}`,
    method: RequestMethod.GET,
    successSchema: sessionStatusSchema,
    errorSchema: basicError
  };
};

export const getPublishableKey = (headers?: Record<string, string>) => {
  return {
    path: `/payments/publishable-key`,
    method: RequestMethod.GET,
    successSchema: publishableKeySchema,
    errorSchema: basicError,
    headers: headers
  };
};
