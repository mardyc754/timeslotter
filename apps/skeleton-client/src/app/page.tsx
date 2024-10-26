import { HydrationBoundary } from '@tanstack/react-query';
import { redirect } from 'next/navigation';

import { fetchUserData } from '@/server/app-router/prefetchUserData';

import { getAllServices } from '@/api/services';

import type { Service } from '@/schemas/api/services';

import { HeroSection } from '@/components/organisms/layout';

import {
  isAdminUser,
  isClientUser,
  isRegularEmployeeUser
} from '@/utils/userUtils';

const Home = async () => {
  const fetchedUser = await fetchUserData();

  if (isClientUser(fetchedUser.userData)) {
    return redirect('/client/profile');
  }

  if (isRegularEmployeeUser(fetchedUser.userData)) {
    return redirect('/employee/profile');
  }

  if (isAdminUser(fetchedUser.userData)) {
    return redirect('/admin/profile');
  }

  let data: Service[] = [];
  try {
    data = await getAllServices({ primaryOnly: true });
  } catch (error) {
    data = [];
  }

  return (
    <HydrationBoundary state={fetchedUser.dehydratedState}>
      <HeroSection services={data} />
    </HydrationBoundary>
  );
};

export default Home;
