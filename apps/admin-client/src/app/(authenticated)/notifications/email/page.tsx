import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';

import { fetchCompanyData } from '@/server/prefetchCompanyData';

import { redirectIfUnauthenticated } from '@/hooks/auth/redirectIfUnauthenticated';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { EmailNotificationEventsCard } from '@/components/organisms/forms/EmailNotificationEventsCard';
import { EmailServerForm } from '@/components/organisms/forms/EmailServerForm';

export const metadata: Metadata = {
  title: 'Configure Email Notifications | Timeslotter',
  description: 'Configure email notifications for your company on Timeslotter'
};

const EmailSettingsForm = async () => {
  const { dehydratedState, companyData } = await fetchCompanyData(1); // TODO: Hardcoded ID for now, make it dynamic

  // eslint-disable-next-line no-undef
  await redirectIfUnauthenticated();

  // if (!isAdminUser(userData)) {
  //   return redirect('/sign-in');
  // }

  return (
    <HydrationBoundary state={dehydratedState}>
      <WrapperWithHeading title="Email notifications">
        <EmailServerForm companyData={companyData} />
        <EmailNotificationEventsCard companyData={companyData} />
      </WrapperWithHeading>
    </HydrationBoundary>
  );
};

export default EmailSettingsForm;
