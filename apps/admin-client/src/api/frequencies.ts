import {
  type Frequency,
  frequencySchema
} from '@timeslotter/validation-schemas/api/frequency';
import { basicError } from '@timeslotter/validation-schemas/common';
import type { CreateOrChangeFrequencyData } from '@timeslotter/validation-schemas/forms/frequency';

import { RequestMethod } from './core/constants';

export const getAllFrequencies = () => {
  return {
    path: `/frequencies`,
    method: RequestMethod.GET,
    successSchema: frequencySchema.array(),
    errorSchema: basicError
  };
};

export const getFrequency = (frequencyId: Frequency['id']) => {
  return {
    path: `/frequencies/${frequencyId}`,
    method: RequestMethod.GET,
    successSchema: frequencySchema,
    errorSchema: basicError
  };
};

export const createFrequency = (data: CreateOrChangeFrequencyData) => {
  return {
    path: `/frequencies`,
    method: RequestMethod.POST,
    data,
    successSchema: frequencySchema,
    errorSchema: basicError
  };
};

export const changeFrequencyData = (
  id: Frequency['id'],
  data: CreateOrChangeFrequencyData
) => {
  return {
    path: `/frequencies/${id}`,
    method: RequestMethod.PUT,
    data,
    successSchema: frequencySchema,
    errorSchema: basicError
  };
};
