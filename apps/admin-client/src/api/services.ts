import {
  type PrimaryService,
  type Service,
  primaryServices,
  service,
  services
} from '@timeslotter/validation-schemas/api/services';
import { basicError } from '@timeslotter/validation-schemas/common';
import { busyHoursData } from '@timeslotter/validation-schemas/forms/orderService';
import {
  type ChangeServiceData,
  type CreateServiceData,
  type ServiceBusyHoursQueryType,
  createServiceErrorSchema
} from '@timeslotter/validation-schemas/forms/service';
import type { ZodType } from 'zod';

import { RequestMethod } from './core/constants';
import type { AllServicesQueryOptions } from './types';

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

export const getServicesBusyHours = (
  params?: ServiceBusyHoursQueryType & { serviceIds: number[] }
) => {
  let parsedParams: ServiceBusyHoursQueryType | undefined = undefined;

  if (params) {
    parsedParams = {
      ...params,
      reoccurrence: params.reoccurrence,
      reoccurrenceType: params.reoccurrenceType,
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
  const secondaryServices =
    data.secondaryServices?.map((service) => service.value) ?? [];

  return {
    path: `/services/${id}`,
    method: RequestMethod.PUT,
    successSchema: service.omit({ defaultPriceId: true }) as ZodType<
      Omit<Service, 'defaultPriceId'>
    >,
    errorSchema: createServiceErrorSchema,
    data: {
      ...data,
      unit: {
        ...data.unit,
        price: data.unit?.price ? parseFloat(data.unit?.price) : undefined
      },
      secondaryServices:
        data.isPrimary && secondaryServices.length > 0
          ? secondaryServices
          : undefined,
      serviceExtraRequirements:
        data.serviceExtraRequirements?.map(
          (requirement) => requirement.value
        ) ?? [],
      frequencies: data.frequencies?.map((frequency) => frequency.value) ?? []
    }
  };
};

export const createService = (data: CreateServiceData) => {
  const secondaryServices = data.secondaryServices.map(
    (service) => service.value
  );

  return {
    path: '/services',
    method: RequestMethod.POST,
    successSchema: service.omit({ defaultPriceId: true }) as ZodType<
      Omit<Service, 'defaultPriceId'>
    >,
    errorSchema: createServiceErrorSchema,
    data: {
      ...data,
      secondaryServices:
        data.isPrimary && secondaryServices.length > 0
          ? [...new Set(secondaryServices)]
          : undefined,
      serviceExtraRequirements:
        data.serviceExtraRequirements?.map(
          (requirement) => requirement.value
        ) ?? [],
      frequencies: data.frequencies?.map((frequency) => frequency.value) ?? []
    }
  };
};
