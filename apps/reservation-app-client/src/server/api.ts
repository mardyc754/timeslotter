import { getCurrentUser } from '@/api/auth';
import { getCurrentCompany, getTheme } from '@/api/company';
import { ssrRequestHandler } from '@/api/core/ssrRequestHandler';
import { getAllServices, getServiceById } from '@/api/services';

import type { Service } from '@timeslotter/validation-schemas/api/services';

export const getCurrentCompanySsr = async () => {
  const requestHandler = await ssrRequestHandler();
  return await requestHandler.handle(getCurrentCompany());
};

export const getAllServicesSsr = async ({
  primaryOnly
}: {
  primaryOnly: boolean;
}) => {
  // I couldn't resist because two awaits next to each other look sooo ugly
  // This is due to Next.js async headers() function used under the hood :P
  const requestHandler = await ssrRequestHandler();

  return await requestHandler.handle(getAllServices({ primaryOnly }));
};

export const getServiceByIdSsr = async (serviceId: Service['id']) => {
  const requestHandler = await ssrRequestHandler();
  return await requestHandler.handle(getServiceById(serviceId));
};

export const getCurrentUserSsr = async () => {
  const requestHandler = await ssrRequestHandler();
  return await requestHandler.handle(getCurrentUser());
};

export const getThemeSsr = async () => {
  const requestHandler = await ssrRequestHandler();
  return await requestHandler.handle(getTheme());
};
