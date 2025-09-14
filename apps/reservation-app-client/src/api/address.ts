import {
  type Address,
  addressSchema
} from '@timeslotter/validation-schemas/api/address';
import { basicError } from '@timeslotter/validation-schemas/common';

import { RequestMethod } from './core/constants';

export const getAddress = (data: Omit<Address, 'id' | 'city'>) => {
  return {
    path: `/addresses/check`,
    method: RequestMethod.POST,
    successSchema: addressSchema.omit({ id: true, city: true }),
    errorSchema: basicError,
    data
  };
};
