import {
  createCheckoutSessionSchema,
  sessionStatusSchema
} from '@/schemas/api/payment';
import type { OrderedService } from '@/schemas/api/services';
import { basicError } from '@/schemas/common';

import { handleFetchingData } from './handleFetchingData';

export const createCheckoutSession = async (
  orderedServices: OrderedService[]
) => {
  return await handleFetchingData({
    path: `/payments/create-checkout-session`,
    method: 'post',
    successSchema: createCheckoutSessionSchema,
    errorSchema: basicError,
    data: orderedServices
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
