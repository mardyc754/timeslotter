import { basicError } from '@/schemas/common';
import { type Address, address } from '@/schemas/forms/orderService';

import { RequestMethod } from './core/constants';

export const getAddress = (data: Address) => {
  return {
    path: `/addresses/check`,
    method: RequestMethod.POST,
    successSchema: address,
    errorSchema: basicError,
    data
  };
};
