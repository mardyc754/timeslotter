import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

import { fetchUserData } from '@/server/app-router/prefetchUserData';

import { ClientScheduler } from '@/components/organisms/scheduler';
import { ClientReservationTable } from '@/components/organisms/tables/ClientReservationTable';
import { ProfilePageTemplate } from '@/components/template/ProfilePageTemplate';

import { isClientUser } from '@/utils/userUtils';

export const metadata: Metadata = {
  title: 'Your profile | Clean and Tidy',
  description: 'Professional cleaning services'
};

const ClientProfilePage = async () => {
  const initialData = await fetchUserData();

  const { userData, dehydratedState } = initialData;

  if (!isClientUser(userData)) {
    return redirect('/sign-in');
  }
  return (
    <HydrationBoundary state={dehydratedState}>
      <ProfilePageTemplate
        userRole={userData.role}
        slots={[
          {
            name: 'Your Reservations',
            content: () => <ClientReservationTable clientId={userData.id} />
          },
          {
            name: 'Visit calendar',
            content: () => <ClientScheduler clientId={userData.id} />
          }
        ]}
      />
    </HydrationBoundary>
  );
};

export default ClientProfilePage;
