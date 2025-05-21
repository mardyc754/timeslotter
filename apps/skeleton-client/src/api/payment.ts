import type { Company } from '@/schemas/api/company';
import {
  createCheckoutSessionSchema,
  publishableKeySchema,
  sessionStatusSchema
} from '@/schemas/api/payment';
import type { Reservation } from '@/schemas/api/reservation';
import type { OrderedService } from '@/schemas/api/services';
import { basicError } from '@/schemas/common';

import { handleFetchingData } from './handleFetchingData';

export const createCheckoutSession = async (
  orderedServices: OrderedService[],
  reservationId: Reservation['id'],
  companyId: Company['id']
) => {
  return await handleFetchingData({
    path: `/payments/create-checkout-session/${companyId}`,
    method: 'post',
    successSchema: createCheckoutSessionSchema,
    errorSchema: basicError,
    data: { orderedServices, reservationId }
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

export const getPublishableKey = async (companyId: Company['id']) => {
  return await handleFetchingData({
    path: `/payments/publishable-key/${companyId}`,
    method: 'get',
    successSchema: publishableKeySchema,
    errorSchema: basicError
  });
};
