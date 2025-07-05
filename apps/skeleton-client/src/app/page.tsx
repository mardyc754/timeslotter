import { HydrationBoundary } from '@tanstack/react-query';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

import { fetchCompanyAndUserData } from '@/server/home';

import { getCurrentCompany } from '@/api/company';
import { getAllServices } from '@/api/services';

import type { Company } from '@/schemas/api/company';
import type { Service } from '@/schemas/api/services';

import { HeroSection } from '@/components/organisms/layout';

import { isClientUser, isEmployeeUser } from '@/utils/userUtils';

const Home = async () => {
  const { dehydratedState, userData } = await fetchCompanyAndUserData();

  if (isClientUser(userData)) {
    return redirect('/client/profile');
  }

  if (isEmployeeUser(userData)) {
    return redirect('/employee/profile');
  }

  let serviceData: Service[] = [];
  let companyData: Company | null = null;
  try {
    [serviceData, companyData] = await Promise.all([
      getAllServices({ primaryOnly: true }),
      getCurrentCompany({
        'x-ssr-origin': (await headers()).get('host') ?? ''
      })
    ]);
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
