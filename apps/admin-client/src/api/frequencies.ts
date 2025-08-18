import { frequencySchema } from '@timeslotter/validation-schemas/api/frequency';
import { basicError } from '@timeslotter/validation-schemas/common';

import { RequestMethod } from './core/constants';

export const getAllFrequencies = () => {
  return {
    path: `/frequencies`,
    method: RequestMethod.GET,
    successSchema: frequencySchema.array(),
    errorSchema: basicError
  };
};
