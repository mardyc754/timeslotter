import { type Company, companySchema } from '@/schemas/api/company';
import { basicError } from '@/schemas/common';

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

export const getCurrentCompany = async (
  headers?: Record<string, string | null>
) => {
  return await handleFetchingData({
    path: `/companies/current`,
    method: 'get',
    successSchema: companySchema,
    errorSchema: basicError,
    headers
  });
};
