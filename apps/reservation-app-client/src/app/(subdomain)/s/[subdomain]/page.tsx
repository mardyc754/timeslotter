import { HydrationBoundary } from '@tanstack/react-query';
import Link from 'next/link';
import { redirect } from 'next/navigation';

import { getAllServicesSsr, getCurrentCompanySsr } from '@/server/api';
import { fetchUserData } from '@/server/user';

import type { Company } from '@timeslotter/validation-schemas/api/company';
import type { BasicServiceData } from '@timeslotter/validation-schemas/api/services';

import { Heading2 } from '@/components/atoms/typography/headings/Heading2';
import { HeroSection } from '@/components/organisms/layout/HeroSection';

import { isClientUser, isEmployeeUser } from '@/utils/userUtils';

import type { PagePropsWithSubdomain } from '@/types/general';

const Home = async ({ params }: PagePropsWithSubdomain) => {
  const { subdomain } = await params;
  const { dehydratedState, userData } = await fetchUserData();

  if (isClientUser(userData)) {
    return redirect(`/s/${subdomain}/client/profile`);
  }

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
        <>
          <HeroSection services={serviceData} companyData={companyData} />
          <div className="flex w-full flex-col items-center gap-6 p-16">
            <Heading2>Select a service</Heading2>
            <div className="grid w-full gap-x-8 sm:grid-cols-2 md:grid-cols-3">
              {/* <Dropdown
                options={options}
                value={selectedValue}
                onChange={setSelectedValue}
                />
                <Button href={`${basePath}/order-service/${selectedValue?.id}`}>
                Order service
                </Button> */}
              {serviceData.map((service) => (
                <Link
                  href={`/s/${subdomain}/order-service/${service.id}`}
                  key={`OrderService-${service.id}`}
                >
                  <div className="bg-card my-8 flex items-center justify-between gap-16 rounded-xl p-8 shadow-md">
                    <p className="text-xl font-semibold">{service.name}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </>
      )}
    </HydrationBoundary>
  );
};

export default Home;
