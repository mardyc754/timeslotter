import { getCurrentCompany } from '@/api/company';
import { ssrApi } from '@/api/core/ssrAPI';
import { getAllServices, getServiceById } from '@/api/services';

import type { Service } from '@/schemas/api/services';

export const getCurrentCompanySsr = async () => {
  const api = await ssrApi();
  return await api.handleRequest(getCurrentCompany());
};

export const getAllServicesSsr = async () => {
  // I couldn't resist because two awaits next to each other look sooo ugly
  // This is due to Next.js async headers() function used under the hood :P
  const api = await ssrApi();

  return await api.handleRequest(getAllServices());
};

export const getServiceByIdSsr = async (serviceId: Service['id']) => {
  const api = await ssrApi();
  return await api.handleRequest(getServiceById(serviceId));
};
