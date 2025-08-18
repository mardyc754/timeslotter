import { themePaletteSchema } from '@timeslotter/validation-schemas/api/company';
import { basicError } from '@timeslotter/validation-schemas/common';

import { RequestMethod } from './core/constants';

export const getAllThemePalettes = () => {
  return {
    path: '/theme-palettes',
    method: RequestMethod.GET,
    successSchema: themePaletteSchema.array(),
    errorSchema: basicError
  };
};
