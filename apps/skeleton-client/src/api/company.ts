import {
  type CompanyWithGateway,
  companyWithGatewaySchema,
  themeSchema
} from '@timeslotter/validation-schemas/api/company';
import { basicError } from '@timeslotter/validation-schemas/common';

import { RequestMethod } from './core/constants';

export const getCompanyById = (
  companyId: CompanyWithGateway['id'],
  headers?: Record<string, string | null>
) => {
  return {
    path: `/companies/${companyId}`,
    method: RequestMethod.GET,
    successSchema: companyWithGatewaySchema,
    errorSchema: basicError,
    headers
  };
};

export const getCurrentCompany = () => {
  return {
    path: `/companies/current`,
    method: RequestMethod.GET,
    successSchema: companyWithGatewaySchema,
    errorSchema: basicError
  };
};

export const getTheme = () => {
  return {
    path: `companies/current/theme`,
    method: RequestMethod.GET,
    successSchema: themeSchema,
    errorSchema: basicError
  };
};
