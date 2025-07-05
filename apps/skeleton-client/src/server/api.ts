import { headers } from 'next/headers';

import { getCurrentCompany } from '@/api/company';
import { getAllServices } from '@/api/services';

export const getCurrentCompanySsr = async () => {
  return await getCurrentCompany({
    'x-ssr-origin': (await headers()).get('host') ?? '',
    'x-is-ssr': 'true'
  });
};

export const getAllServicesSsr = async () => {
  return await getAllServices(
    { primaryOnly: true },
    {
      host: (await headers()).get('host') ?? '',
      'x-is-ssr': 'true'
    }
  );
};
