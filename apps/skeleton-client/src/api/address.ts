import {
  type Address,
  address
} from '@timeslotter/validation-schemas/api/address';
import { basicError } from '@timeslotter/validation-schemas/common';

import { RequestMethod } from './core/constants';

export const getAddress = (data: Omit<Address, 'id'>) => {
  return {
    path: `/addresses/check`,
    method: RequestMethod.POST,
    successSchema: address.omit({ id: true }),
    errorSchema: basicError,
    data
  };
};
