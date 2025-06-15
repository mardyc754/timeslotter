import { HydrationBoundary } from '@tanstack/react-query';
import { redirect } from 'next/navigation';

import { fetchUserData } from '@/server/app-router/prefetchUserData';

import { getAllServices } from '@/api/services';

import type { Service } from '@/schemas/api/services';

import { HeroSection } from '@/components/organisms/layout';

import { isClientUser, isEmployeeUser } from '@/utils/userUtils';

const Home = async () => {
  const fetchedData = await fetchUserData();

  if (isClientUser(fetchedData.userData)) {
    return redirect('/client/profile');
  }

  if (isEmployeeUser(fetchedData.userData)) {
    return redirect('/employee/profile');
  }

  let data: Service[] = [];
  try {
    data = await getAllServices({ primaryOnly: true });
  } catch (error) {
    data = [];
  }

  return (
    <HydrationBoundary state={fetchedData.dehydratedState}>
      <HeroSection services={data} />
    </HydrationBoundary>
  );
};

export default Home;
