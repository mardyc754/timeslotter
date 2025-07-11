import { ISOString, basicError } from '@/schemas/common';

import { RequestMethod } from './core/constants';

export const getHolidayDates = (year: number) => {
  return {
    path: `/dates/holidays`,
    method: RequestMethod.GET,
    successSchema: ISOString.array(),
    errorSchema: basicError,
    params: { year }
  };
};
