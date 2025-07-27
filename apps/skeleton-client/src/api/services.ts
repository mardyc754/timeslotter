import type { Stringified } from 'type-fest';
import type { ZodType } from 'zod';

import {
  type BasicServiceData,
  type Service,
  primaryServices,
  service,
  services
} from '@timeslotter/validation-schemas/api/services';
import { basicError } from '@timeslotter/validation-schemas/common';
import { busyHoursData } from '@timeslotter/validation-schemas/forms/orderService';

import { RequestMethod } from './core/constants';
import type {
  AllServicesQueryOptions,
  ServiceBusyHoursQueryOptions
} from './types';

export const getAllServices = (options?: AllServicesQueryOptions) => {
  const primaryOnly = options?.primaryOnly ?? false;

  return {
    path: `/services`,
    method: RequestMethod.GET,
    successSchema: primaryOnly
      ? (primaryServices as ZodType<BasicServiceData[]>)
      : (services as ZodType<Service[]>),
    errorSchema: basicError,
    params: options
  };
};

export const getServiceById = (id: Service['id']) => {
  return {
    path: `/services/${id}`,
    method: RequestMethod.GET,
    successSchema: service as ZodType<Service>,
    errorSchema: basicError,
    params: {
      includeSecondaryServices: true,
      includefrequencies: true
    }
  };
};

export const getServicesBusyHours = (params?: ServiceBusyHoursQueryOptions) => {
  let parsedParams: Stringified<ServiceBusyHoursQueryOptions> | undefined =
    undefined;

  if (params) {
    parsedParams = {
      ...params,
      frequency: params.frequency as string | undefined,
      serviceIds: params.serviceIds?.join(',')
    };
  }

  return {
    path: `/services/busy-hours`,
    method: RequestMethod.GET,
    successSchema: busyHoursData,
    errorSchema: basicError,
    params: parsedParams
  };
};
