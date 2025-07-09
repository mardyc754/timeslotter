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
  createServiceErrorSchema
} from '@/schemas/forms/admin';
import { busyHoursData } from '@/schemas/forms/orderService';

import { handleFetchingData } from './handleFetchingData';
import type {
  AllServicesQueryOptions,
  ServiceBusyHoursQueryOptions
} from './types';

export const getAllServices = async (
  tenantId: string,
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
    headers: {
      ...headers,
      'x-tenant-id': tenantId
    }
  });
};

export const getServiceById = async (
  tenantId: string,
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
    headers: {
      ...headers,
      'x-tenant-id': tenantId
    }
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
  tenantId: string,
  id: Service['id'],
  data: ChangeServiceData
) => {
  const secondaryServices = [
    ...(data.secondaryServices?.primaryServices ?? []),
    ...(data.secondaryServices?.secondaryServices ?? [])
  ];
  return await handleFetchingData({
    path: `/services/${id}`,
    method: 'put',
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
    },
    headers: {
      'x-tenant-id': tenantId
    }
  });
};

export const createService = async (
  tenantId: string,
  data: CreateServiceData
) => {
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
          : undefined
    }
  });
};
