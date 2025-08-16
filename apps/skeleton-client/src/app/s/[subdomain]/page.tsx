import { HydrationBoundary } from '@tanstack/react-query';
import { redirect } from 'next/navigation';

import { getAllServicesSsr, getCurrentCompanySsr } from '@/server/api';
import { fetchUserData } from '@/server/user';

import type { Company } from '@timeslotter/validation-schemas/api/company';
import type { BasicServiceData } from '@timeslotter/validation-schemas/api/services';

import { HeroSection } from '@/components/organisms/layout/HeroSection';

import { isClientUser, isEmployeeUser } from '@/utils/userUtils';

import type { PagePropsWithSubdomain } from '@/types/general';

const Home = async ({ params }: PagePropsWithSubdomain) => {
  const { subdomain } = await params;
  const { dehydratedState, userData } = await fetchUserData();

  // if (isClientUser(userData)) {
  //   return redirect(`/s/${subdomain}/client/profile`);
  // }

  if (isEmployeeUser(userData)) {
    return redirect(`/s/${subdomain}/employee/profile`);
  }

  let serviceData: BasicServiceData[] = [];
  let companyData: Company | null = null;
  try {
    [serviceData, companyData] = await Promise.all([
      getAllServicesSsr({ primaryOnly: true }),
      getCurrentCompanySsr()
    ]);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    serviceData = [];
    companyData = null;
  }

  return (
    <HydrationBoundary state={dehydratedState}>
      {companyData && (
        <HeroSection services={serviceData} companyData={companyData} />
      )}
    </HydrationBoundary>
  );
};

export default Home;
