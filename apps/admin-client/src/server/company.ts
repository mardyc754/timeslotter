import type { Company } from '@timeslotter/validation-schemas/api/company';

import { getCompanyById } from '@/api/company';
import { ssrRequestHandler } from '@/api/core/ssrRequestHandler';

import { getCurrentUserSsr } from './user';

export async function getCompanyByIdSsr(companyId: Company['id']) {
  const requestHandler = await ssrRequestHandler();

  return await requestHandler.handle(getCompanyById(companyId));
}

export async function getCurrentUserAndCompanySsr() {
  const userData = await getCurrentUserSsr();
  if (
    Object.keys(userData).length === 0 ||
    !('company' in userData) ||
    !userData.company
  ) {
    return {
      userData,
      companyData: null
    };
  }

  const companyData = await getCompanyByIdSsr(userData.company.id);

  return {
    userData,
    companyData
  };
}
