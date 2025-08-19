import type { Company } from '@timeslotter/validation-schemas/api/company';
import {
  createCheckoutSessionResponseSchema,
  publishableKeySchema,
  sessionStatusSchema
} from '@timeslotter/validation-schemas/api/payment';
import type {
  CreatedReservation,
  CreatedVisit
} from '@timeslotter/validation-schemas/api/reservation';
import { basicError } from '@timeslotter/validation-schemas/common';

import { RequestMethod } from './core/constants';

export const createCheckoutSession = (
  visits: CreatedVisit[],
  stripeCouponId: CreatedReservation['stripeCouponId']
) => {
  return {
    path: `/payments/create-checkout-session`,
    method: RequestMethod.POST,
    successSchema: createCheckoutSessionResponseSchema,
    errorSchema: basicError,
    data: { visits, stripeCouponId }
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
