import { parse } from 'path';
import type { Stringified } from 'type-fest';
import type { ZodType } from 'zod';

import {
  type PrimaryService,
  type Service,
  primaryServices,
  service,
  services
} from '@/schemas/api/services';
import { basicError } from '@/schemas/common';
import {
  ChangeServiceData,
  type CreateServiceData,
  type UpdateServiceData,
  createServiceErrorSchema
} from '@/schemas/forms/admin';
import { busyHoursData } from '@/schemas/forms/orderService';

import { handleFetchingData } from './handleFetchingData';
import type {
  AllServicesQueryOptions,
  ServiceBusyHoursQueryOptions
} from './types';

export const getAllServices = async (
  options?: AllServicesQueryOptions,
  headers?: Record<string, string | null>
) => {
  const primaryOnly = options?.primaryOnly ?? false;

  return await handleFetchingData({
    path: `/services`,
    method: 'get',
    successSchema: primaryOnly
      ? (primaryServices as ZodType<PrimaryService[]>)
      : (services as ZodType<Service[]>),
    errorSchema: basicError,
    params: options,
    headers
  });
};

export const getServiceById = async (
  id: Service['id'],
  headers?: Record<string, string | null>
) => {
  return await handleFetchingData({
    path: `/services/${id}`,
    method: 'get',
    successSchema: service as ZodType<Service>,
    errorSchema: basicError,
    params: {
      includeSecondaryServices: true,
      includeCleaningFrequencies: true
    },
    headers
  });
};

export const getServicesBusyHours = async (
  params?: ServiceBusyHoursQueryOptions
) => {
  let parsedParams: Stringified<ServiceBusyHoursQueryOptions> | undefined =
    undefined;

  if (params) {
    parsedParams = {
      ...params,
      frequency: params.frequency as string | undefined,
      serviceIds: params.serviceIds?.join(',')
    };
  }

  return await handleFetchingData({
    path: `/services/busy-hours`,
    method: 'get',
    successSchema: busyHoursData,
    errorSchema: basicError,
    params: parsedParams
  });
};

export const changeServiceData = async (
  id: Service['id'],
  data: ChangeServiceData
) => {
  const secondaryServices = Object.entries(data.secondaryServices).filter(
    ([_, value]) => value
  );

  console.log(data);
  return await handleFetchingData({
    path: `/services/${id}`,
    method: 'put',
    successSchema: service as ZodType<Service>,
    errorSchema: createServiceErrorSchema,
    params: {
      includeSecondaryServices: true,
      includeCleaningFrequencies: true
    },
    data: {
      ...data,
      unit: {
        ...data.unit,
        price: data.unit?.price ? parseFloat(data.unit?.price) : undefined
      },
      detergentsCost: data.detergentsCost
        ? parseFloat(data.detergentsCost)
        : undefined,
      secondaryServices:
        data.isPrimary && secondaryServices.length > 0
          ? secondaryServices.map(([key]) => parseInt(key))
          : undefined,
      frequencies: data.frequencies
        ? Object.entries(data.frequencies)
            .filter(([_, value]) => value)
            .map(([key]) => key)
        : undefined
    }
  });
};

export const createService = async (data: CreateServiceData) => {
  const secondaryServices = Object.entries(data.secondaryServices).filter(
    ([_, value]) => value
  );

  return await handleFetchingData({
    path: '/services',
    method: 'post',
    successSchema: service as ZodType<Service>,
    errorSchema: createServiceErrorSchema,
    data: {
      ...data,
      secondaryServices:
        data.isPrimary && secondaryServices.length > 0
          ? secondaryServices.map(([key]) => parseInt(key))
          : undefined,
      frequencies: data.frequencies
        ? Object.entries(data.frequencies)
            .filter(([_, value]) => value)
            .map(([key]) => key)
        : undefined
    }
  });
};
