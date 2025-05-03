import {
  createCheckoutSessionSchema,
  sessionStatusSchema
} from '@/schemas/api/payment';
import { basicError } from '@/schemas/common';

import { handleFetchingData } from './handleFetchingData';

export const createCheckoutSession = async () => {
  return await handleFetchingData({
    path: `/payments/create-checkout-session`,
    method: 'post',
    successSchema: createCheckoutSessionSchema,
    errorSchema: basicError
  });
};

export const getSessionStatus = async (sessionId: string) => {
  return await handleFetchingData({
    path: `/payments/session-status?sessionId=${sessionId}`,
    method: 'get',
    successSchema: sessionStatusSchema,
    errorSchema: basicError
  });
};
