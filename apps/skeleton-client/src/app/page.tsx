import { HydrationBoundary } from '@tanstack/react-query';
import { redirect } from 'next/navigation';

import { fetchCompanyAndUserData } from '@/server/home';

import { getAllServices } from '@/api/services';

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

  let data: Service[] = [];
  try {
    data = await getAllServices({ primaryOnly: true });
  } catch (error) {
    data = [];
  }

  return (
    <HydrationBoundary state={dehydratedState}>
      <HeroSection services={data} />
    </HydrationBoundary>
  );
};

export default Home;
