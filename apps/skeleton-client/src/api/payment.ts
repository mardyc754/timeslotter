import type { Company } from '@/schemas/api/company';
import {
  createCheckoutSessionSchema,
  publishableKeySchema,
  sessionStatusSchema
} from '@/schemas/api/payment';
import type { CreatedVisit } from '@/schemas/api/reservation';
import { basicError } from '@/schemas/common';

import { handleFetchingData } from './handleFetchingData';

export const createCheckoutSession = async (visits: CreatedVisit[]) => {
  return await handleFetchingData({
    path: `/payments/create-checkout-session`,
    method: 'post',
    successSchema: createCheckoutSessionSchema,
    errorSchema: basicError,
    data: { visits }
  });
};

export const getSessionStatus = async (
  sessionId: string,
  companyId: Company['id']
) => {
  return await handleFetchingData({
    path: `/payments/session-status/${companyId}?sessionId=${sessionId}`,
    method: 'get',
    successSchema: sessionStatusSchema,
    errorSchema: basicError
  });
};

export const getPublishableKey = async (headers?: Record<string, string>) => {
  return await handleFetchingData({
    path: `/payments/publishable-key`,
    method: 'get',
    successSchema: publishableKeySchema,
    errorSchema: basicError,
    headers: headers
  });
};
