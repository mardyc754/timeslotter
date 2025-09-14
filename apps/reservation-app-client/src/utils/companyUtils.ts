import type { Company } from '@timeslotter/validation-schemas/api/company';

// import { formatPhoneNumberString } from './stringUtils';

export const extractContactDataFromCompany = (companyData: Company) => {
  const { companyAddress: address } = companyData;
  return address
    ? `${address.street} ${address.houseNumber}, ${address.postCode} ${address.city} | Phone: ${companyData.phone}`
    : '';
};
