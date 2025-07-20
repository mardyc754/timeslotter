import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

import { fetchUserData } from '@/server/user';

import { EmployeeScheduler } from '@/components/organisms/scheduler/EmployeeScheduler';
import { EmployeeReservationTable } from '@/components/organisms/tables/EmployeeReservationTable';
import { ProfilePageTemplate } from '@/components/template/ProfilePageTemplate';

import { isEmployeeUser } from '@/utils/userUtils';

import type { PagePropsWithSubdomain } from '@/types/general';

export const metadata: Metadata = {
  title: 'Your profile | Reservation App',
  description: 'Professional services'
};

export default async function EmployeeProfilePage({
  params
}: PagePropsWithSubdomain) {
  const { subdomain } = await params;

  const initialData = await fetchUserData();

  const { userData, dehydratedState } = initialData;

  if (!isEmployeeUser(userData)) {
    return redirect(`/s/${subdomain}/sign-in`);
  }

  return (
    <HydrationBoundary state={dehydratedState}>
      <ProfilePageTemplate
        slots={[
          {
            name: 'Awaiting reservations',
            content: () => <EmployeeReservationTable employeeId={userData.id} />
          },
          {
            name: 'Visit calendar',
            content: () => <EmployeeScheduler employeeData={userData} />
          }
        ]}
      />
    </HydrationBoundary>
  );
}
