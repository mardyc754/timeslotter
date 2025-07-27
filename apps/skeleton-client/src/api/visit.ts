import type { ZodType } from 'zod';

import {
  type Visit,
  type VisitPart,
  type VisitPartWithVisitData,
  type VisitWithEmployees,
  visitPartWithVisitData,
  visitSchemaWithEmployees
} from '@timeslotter/validation-schemas/api/reservation';
import { basicError } from '@timeslotter/validation-schemas/common';

import { RequestMethod } from './core/constants';

export const getVisitById = (id: VisitPart['id']) => {
  return {
    path: `/visits/${id}`,
    method: RequestMethod.GET,
    successSchema:
      visitSchemaWithEmployees as unknown as ZodType<VisitWithEmployees>,
    errorSchema: basicError,
    params: { includeEmployee: true }
  };
};

export const changeVisitData = (visitId: Visit['id'], newStartDate: string) => {
  return {
    path: `/visits/${visitId}`,
    method: RequestMethod.PUT,
    successSchema:
      visitSchemaWithEmployees as unknown as ZodType<VisitWithEmployees>,
    errorSchema: basicError,
    data: { startDate: newStartDate }
  };
};

export const cancelVisit = (visitId: Visit['id']) => {
  return {
    path: `/visits/${visitId}/cancel`,
    method: RequestMethod.PUT,
    successSchema:
      visitSchemaWithEmployees as unknown as ZodType<VisitWithEmployees>,
    errorSchema: basicError
  };
};

export const getVisitPartById = (id: VisitPart['id']) => {
  return {
    path: `/visit-parts/${id}`,
    method: RequestMethod.GET,
    successSchema:
      visitPartWithVisitData as unknown as ZodType<VisitPartWithVisitData>,
    errorSchema: basicError,
    params: { includeEmployee: true }
  };
};

export const cancelVisitPart = (visitId: VisitPart['id']) => {
  return {
    path: `/visit-parts/${visitId}/cancel`,
    method: RequestMethod.PUT,
    successSchema:
      visitPartWithVisitData as unknown as ZodType<VisitPartWithVisitData>,
    errorSchema: basicError
  };
};
