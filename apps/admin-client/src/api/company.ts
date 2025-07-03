import {
  FullCompany,
  companySchema,
  emptyCompanySchema,
  fullCompanySchema
} from '@/schemas/api/company';
import { basicError } from '@/schemas/common';
import { ChangeBookingRules } from '@/schemas/forms/bookingRules';
import { CompanyChangeData, CreateCompanyData } from '@/schemas/forms/company';

import { handleFetchingData } from './handleFetchingData';

export const getCompanyById = async (
  companyId: FullCompany['id'] | undefined,
  headers?: Record<string, string | null>
) => {
  if (!companyId) {
    return null;
  }

  return await handleFetchingData({
    path: `/companies/${companyId}`,
    method: 'get',
    successSchema: fullCompanySchema.or(emptyCompanySchema),
    errorSchema: basicError,
    headers
  });
};

export const createCompany = async (data: CreateCompanyData) => {
  return await handleFetchingData({
    path: '/companies',
    method: 'post',
    successSchema: companySchema,
    errorSchema: basicError,
    data
  });
};

export const changeCompanyData = async (
  companyId: FullCompany['id'],
  data: Partial<CompanyChangeData>
) => {
  return await handleFetchingData({
    path: `/companies/${companyId}`,
    method: 'put',
    successSchema: fullCompanySchema,
    errorSchema: basicError,
    data
  });
};

export const changeBookingRules = async (
  companyId: FullCompany['id'],
  data: ChangeBookingRules
) => {
  return await handleFetchingData({
    path: `/companies/${companyId}/booking-rules`,
    method: 'put',
    successSchema: fullCompanySchema,
    errorSchema: basicError,
    data
  });
};
