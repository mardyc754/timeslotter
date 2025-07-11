import { type Company, companySchema } from '@/schemas/api/company';
import { basicError } from '@/schemas/common';

import { RequestMethod } from './core/constants';

export const getCompanyById = (
  companyId: Company['id'],
  headers?: Record<string, string | null>
) => {
  return {
    path: `/companies/${companyId}`,
    method: RequestMethod.GET,
    successSchema: companySchema,
    errorSchema: basicError,
    headers
  };
};

export const getCurrentCompany = (headers?: Record<string, string | null>) => {
  return {
    path: `/companies/current`,
    method: RequestMethod.GET,
    successSchema: companySchema,
    errorSchema: basicError,
    headers
  };
};
