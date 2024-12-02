import { HydrationBoundary } from '@tanstack/react-query';
import { redirect } from 'next/navigation';

import { fetchUserData } from '@/server/app-router/prefetchUserData';

import { AdminScheduler } from '@/components/organisms/scheduler';
import { EmployeeTable, ServiceTable } from '@/components/organisms/tables';
import { EmployeeReservationTable } from '@/components/organisms/tables/EmployeeReservationTable';
import { ProfilePageTemplate } from '@/components/template/ProfilePageTemplate';

import { isAdminUser } from '@/utils/userUtils';

import type { PageProps } from '@/types/general';

// TODO: TO be removed when the admin functionality will be fully moved to the new admin panel
export default async function AdminProfilePage({
  searchParams
}: PageProps<unknown, { defaultTab: string }>) {
  const { userData, dehydratedState } = await fetchUserData();

  if (!isAdminUser(userData)) {
    return redirect('/sign-in');
  }

  const { defaultTab } = searchParams;

  return (
    <HydrationBoundary state={dehydratedState}>
      <ProfilePageTemplate
        defaultTab={typeof defaultTab === 'string' ? defaultTab : undefined}
        userRole={userData.role}
        slots={[
          {
            name: 'Awaiting reservations',
            content: () => <EmployeeReservationTable employeeId={userData.id} />
          },
          {
            name: 'Employee visit calendar',
            content: () => (
              <AdminScheduler className="w-full" employeeId={userData.id} />
            )
          },
          {
            name: 'Employees',
            content: () => <EmployeeTable />
          },
          {
            name: 'Services',
            content: () => <ServiceTable />
          }
        ]}
      />
    </HydrationBoundary>
  );
}
