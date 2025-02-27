import {
  Company,
  companySchema,
  emailServerConfigSchema
} from '@/schemas/api/company';
import { basicError } from '@/schemas/common';
import { ChangeBookingRules } from '@/schemas/forms/bookingRules';
import { CompanyChangeData, EmailServerData } from '@/schemas/forms/company';

import { handleFetchingData } from './handleFetchingData';

export const getCompanyById = async (
  companyId: Company['id'],
  headers?: Record<string, string | null>
) => {
  return await handleFetchingData({
    path: `/companies/${companyId}`,
    method: 'get',
    successSchema: companySchema,
    errorSchema: basicError,
    headers
  });
};

export const changeCompanyData = async (
  companyId: Company['id'],
  data: Partial<CompanyChangeData>
) => {
  return await handleFetchingData({
    path: `/companies/${companyId}`,
    method: 'put',
    successSchema: companySchema,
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
    successSchema: companySchema,
    errorSchema: basicError,
    data
  });
};

export const changeEmailServerConfig = async (
  companyId: Company['id'],
  data: EmailServerData
) => {
  return await handleFetchingData({
    path: `/companies/${companyId}/email-server-config`,
    method: 'put',
    successSchema: emailServerConfigSchema,
    errorSchema: basicError,
    data
  });
};
