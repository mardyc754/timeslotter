import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

import { fetchCompanyAndUserData } from '@/server/home';

import { ClientScheduler } from '@/components/organisms/scheduler';
import { ClientReservationTable } from '@/components/organisms/tables/ClientReservationTable';
import { ProfilePageTemplate } from '@/components/template/ProfilePageTemplate';

import { isClientUser } from '@/utils/userUtils';

export const metadata: Metadata = {
  title: 'Your profile | Reservation App',
  description: 'Professional cleaning services'
};

const ClientProfilePage = async () => {
  const initialData = await fetchCompanyAndUserData();

  const { userData, dehydratedState } = initialData;

  if (!isClientUser(userData)) {
    return redirect('/sign-in');
  }
  return (
    <HydrationBoundary state={dehydratedState}>
      <ProfilePageTemplate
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
