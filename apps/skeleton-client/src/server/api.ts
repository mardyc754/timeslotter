import { headers } from 'next/headers';

import { getCurrentCompany } from '@/api/company';
import { getAllServices, getServiceById } from '@/api/services';

import type { Service } from '@/schemas/api/services';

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
      'x-ssr-origin': (await headers()).get('host') ?? '',
      'x-is-ssr': 'true'
    }
  );
};

export const getServiceByIdSsr = async (serviceId: Service['id']) => {
  return await getServiceById(serviceId, {
    'x-ssr-origin': (await headers()).get('host') ?? '',
    'x-is-ssr': 'true'
  });
};
