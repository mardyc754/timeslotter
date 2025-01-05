import { type Company, companySchema } from '@/schemas/api/company';
import { basicError } from '@/schemas/common';
import { type CompanyChangeData } from '@/schemas/forms/company';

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
