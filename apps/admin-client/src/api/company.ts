import {
  type Company,
  type FullCompany,
  companySchema,
  emptyCompanySchema,
  fullCompanySchema
} from '@timeslotter/validation-schemas/api/company';
import { basicError } from '@timeslotter/validation-schemas/common';
import { type ChangeBookingRules } from '@timeslotter/validation-schemas/forms/bookingRules';
import {
  type CompanyChangeData,
  type CreateCompanyData
} from '@timeslotter/validation-schemas/forms/company';

import { RequestMethod } from './core/constants';

export const getCompanyById = (companyId: FullCompany['id']) => {
  return {
    path: `/companies/${companyId}`,
    method: RequestMethod.GET,
    successSchema: fullCompanySchema.or(emptyCompanySchema),
    errorSchema: basicError
  };
};

// tenantId is passed in x-tenant-id header
export const getCompanyByTenantId = () => {
  return {
    path: `/companies/current`,
    method: RequestMethod.GET,
    successSchema: fullCompanySchema.or(emptyCompanySchema),
    errorSchema: basicError
  };
};

export const createCompany = (data: CreateCompanyData) => {
  return {
    path: '/companies',
    method: RequestMethod.POST,
    successSchema: companySchema,
    errorSchema: basicError,
    data
  };
};

export const changeCompanyData = (
  companyId: FullCompany['id'],
  data: Partial<CompanyChangeData>
) => {
  return {
    path: `/companies/${companyId}`,
    method: RequestMethod.PUT,
    successSchema: fullCompanySchema,
    errorSchema: basicError,
    data
  };
};

export const changeBookingRules = (
  companyId: Company['id'],
  data: ChangeBookingRules
) => {
  return {
    path: `/companies/${companyId}/booking-rules`,
    method: RequestMethod.PUT,
    successSchema: fullCompanySchema,
    errorSchema: basicError,
    data
  };
};
