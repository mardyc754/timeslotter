import {
  PrimaryService,
  type Service,
  primaryServices,
  service,
  services
} from '@timeslotter/validation-schemas/api/services';
import { basicError } from '@timeslotter/validation-schemas/common';
import { busyHoursData } from '@timeslotter/validation-schemas/forms/orderService';
import {
  ChangeServiceData,
  type CreateServiceData,
  createServiceErrorSchema
} from '@timeslotter/validation-schemas/forms/service';
import type { Stringified } from 'type-fest';
import type { ZodType } from 'zod';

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
      ? (primaryServices as unknown as ZodType<PrimaryService[]>)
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
      includeCleaningFrequencies: true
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

export const changeServiceData = (
  id: Service['id'],
  data: ChangeServiceData
) => {
  const secondaryServices = [
    ...(data.secondaryServices?.primaryServices ?? []),
    ...(data.secondaryServices?.secondaryServices ?? [])
  ];
  return {
    path: `/services/${id}`,
    method: RequestMethod.PUT,
    successSchema: service as ZodType<Service>,
    errorSchema: createServiceErrorSchema,
    data: {
      ...data,
      unit: {
        ...data.unit,
        price: data.unit?.price ? parseFloat(data.unit?.price) : undefined
      },
      // detergentsCost: data.detergentsCost
      //   ? parseFloat(data.detergentsCost)
      //   : undefined,
      secondaryServices:
        data.isPrimary && secondaryServices.length > 0
          ? secondaryServices
          : undefined
    }
  };
};

export const createService = (data: CreateServiceData) => {
  const secondaryServices = Object.values(data.secondaryServices ?? {})
    .filter((service) => service.length > 0)
    .flat();

  return {
    path: '/services',
    method: RequestMethod.POST,
    successSchema: service as ZodType<Service>,
    errorSchema: createServiceErrorSchema,
    data: {
      ...data,
      secondaryServices:
        data.isPrimary && secondaryServices.length > 0
          ? [...new Set(secondaryServices)]
          : undefined
    }
  };
};
