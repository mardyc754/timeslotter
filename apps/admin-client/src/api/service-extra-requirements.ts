import { ZodType } from 'zod';

import {
  ServiceExtraRequirement,
  serviceExtraRequirementSchema
} from '@/schemas/api/services';
import { basicError } from '@/schemas/common';
import { CreateServiceExtraRequirementData } from '@/schemas/forms/serviceExtraRequirement';

import { RequestMethod } from './core/constants';

export const getAllServiceExtraRequirements = () => {
  return {
    path: `/service-extra-requirements`,
    method: RequestMethod.GET,
    successSchema: serviceExtraRequirementSchema.array() as ZodType<
      ServiceExtraRequirement[]
    >,
    errorSchema: basicError
  };
};

export const createServiceExtraRequirement = (
  data: CreateServiceExtraRequirementData
) => {
  return {
    path: `/service-extra-requirements`,
    method: RequestMethod.POST,
    data,
    successSchema:
      serviceExtraRequirementSchema as ZodType<ServiceExtraRequirement>,
    errorSchema: basicError
  };
};

export const getServiceExtraRequirement = (
  serviceExtraRequirementId: ServiceExtraRequirement['id']
) => {
  return {
    path: `/service-extra-requirements/${serviceExtraRequirementId}`,
    method: RequestMethod.GET,
    successSchema:
      serviceExtraRequirementSchema as ZodType<ServiceExtraRequirement>,
    errorSchema: basicError
  };
};

export const changeServiceExtraRequirementData = (
  serviceExtraRequirementId: ServiceExtraRequirement['id'],
  data: CreateServiceExtraRequirementData
) => {
  return {
    path: `/service-extra-requirements/${serviceExtraRequirementId}`,
    method: RequestMethod.PUT,
    data,
    successSchema:
      serviceExtraRequirementSchema as ZodType<ServiceExtraRequirement>,
    errorSchema: basicError
  };
};
