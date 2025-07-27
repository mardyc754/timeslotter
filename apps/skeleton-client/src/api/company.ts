import {
  type CompanyWithGateway,
  companyWithGatewaySchema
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
