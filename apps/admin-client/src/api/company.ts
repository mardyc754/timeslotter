import {
  Company,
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
  companyId: FullCompany['id'],
  headers?: Record<string, string | null>
) => {
  return await handleFetchingData({
    path: `/companies/${companyId}`,
    method: 'get',
    successSchema: fullCompanySchema.or(emptyCompanySchema),
    errorSchema: basicError,
    headers
  });
};

export const getCompanyByTenantId = async (
  companyTenantId: FullCompany['subdomain'],
  headers?: Record<string, string | null>
) => {
  return await handleFetchingData({
    path: `/companies/current`,
    method: 'get',
    successSchema: fullCompanySchema.or(emptyCompanySchema),
    errorSchema: basicError,
    headers: {
      ...headers,
      'x-tenant-id': companyTenantId
    }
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
  companyId: Company['id'],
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
