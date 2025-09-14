import {
  type VisitPart,
  type VisitPartWithVisitData,
  visitPartWithVisitData
} from '@timeslotter/validation-schemas/api/reservation';
import { basicError } from '@timeslotter/validation-schemas/common';
import type { ZodType } from 'zod';

import { RequestMethod } from './core/constants';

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
