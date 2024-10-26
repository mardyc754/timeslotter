import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

import { fetchUserData } from '@/server/app-router/prefetchUserData';

import { Heading1 } from '@/components/atoms/typography/headings';
import { CreateServiceForm } from '@/components/organisms/forms/CreateServiceForm';

import { isAdminUser } from '@/utils/userUtils';

export const metadata: Metadata = {
  title: 'Create Service | Clean and Tidy',
  description: 'Professional cleaning services'
};

const CreateServicePage = async () => {
  const initialData = await fetchUserData();

  const { userData, dehydratedState } = initialData;

  if (!isAdminUser(userData)) {
    return redirect('/sign-in');
  }

  return (
    <HydrationBoundary state={dehydratedState}>
      <div className="px-8 py-16 md:px-16">
        <Heading1>Create service</Heading1>
        <CreateServiceForm />
      </div>
    </HydrationBoundary>
  );
};

export default CreateServicePage;
