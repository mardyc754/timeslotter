import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';

import { fetchUserData } from '@/server/prefetchUserData';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';

export const metadata: Metadata = {
  title: 'Create Employee | Clean and Tidy',
  description: 'Professional cleaning services'
};

const SmSSettingsForm = async () => {
  const { userData, dehydratedState } = await fetchUserData();

  // if (!isAdminUser(userData)) {
  //   return redirect('/sign-in');
  // }

  return (
    <HydrationBoundary state={dehydratedState}>
      <WrapperWithHeading title="SMS notification settings">
        TODO
      </WrapperWithHeading>
    </HydrationBoundary>
  );
};

export default SmSSettingsForm;
