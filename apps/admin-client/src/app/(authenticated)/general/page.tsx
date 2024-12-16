import { HydrationBoundary } from '@tanstack/react-query';
import { Metadata } from 'next';

import { fetchCompanyData } from '@/server/prefetchCompanyData';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { CompanyInfoForm } from '@/components/organisms/forms/CompanyInfoForm';

export const metadata: Metadata = {
  title: 'Change General Data | Timeslotter',
  description: 'Change general data'
};

export default async function GeneralInfo() {
  const { dehydratedState, companyData } = await fetchCompanyData(1); // TODO: Hardcoded ID for now, make it dynamic

  return (
    <HydrationBoundary state={dehydratedState}>
      <WrapperWithHeading title="General Info">
        <CompanyInfoForm companyData={companyData} />
      </WrapperWithHeading>
    </HydrationBoundary>
  );
}
