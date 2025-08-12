import { CompanyProvider } from '@/providers/CompanyProvider';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

import { getCurrentCompanySsr, getCurrentUserSsr } from '@/server/api';

import type { CompanyWithGateway } from '@timeslotter/validation-schemas/api/company';

import { ClientScheduler } from '@/components/organisms/scheduler/ClientScheduler';
import { ClientReservationTable } from '@/components/organisms/tables/ClientReservationTable';
import { ProfilePageTemplate } from '@/components/template/ProfilePageTemplate';

import { isClientUser } from '@/utils/userUtils';

import type { PagePropsWithSubdomain } from '@/types/general';

export const metadata: Metadata = {
  title: 'Your profile | Reservation App',
  description: 'Professional services'
};

const ClientProfilePage = async ({ params }: PagePropsWithSubdomain) => {
  const { subdomain } = await params;

  const userData = await getCurrentUserSsr();

  if (!isClientUser(userData)) {
    return redirect(`/s/${subdomain}/sign-in`);
  }

  let companyData: CompanyWithGateway | null = null;
  try {
    companyData = await getCurrentCompanySsr();
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    companyData = null;
  }

  return (
    <CompanyProvider companyData={companyData}>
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
    </CompanyProvider>
  );
};

export default ClientProfilePage;
