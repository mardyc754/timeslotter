import { HydrationBoundary } from '@tanstack/react-query';
import type { Metadata } from 'next';

import { fetchCompanyData } from '@/server/prefetchCompanyData';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { SMSGatewayForm } from '@/components/organisms/forms/SMSGatewayForm';
import { SMSNotificationEventsCard } from '@/components/organisms/forms/SMSNotificationEventsCard';

export const metadata: Metadata = {
  title: 'Configure SMS notifications | Timeslotter',
  description: 'Configure SMS notifications for your company in Timeslotter.'
};

const SmSSettingsForm = async () => {
  const { dehydratedState, companyData } = await fetchCompanyData(1); // TODO: Hardcoded ID for now, make it dynamic

  // if (!isAdminUser(userData)) {
  //   return redirect('/sign-in');
  // }

  return (
    <HydrationBoundary state={dehydratedState}>
      <WrapperWithHeading title="SMS notification settings">
        <SMSGatewayForm companyData={companyData} />
        <SMSNotificationEventsCard />
      </WrapperWithHeading>
    </HydrationBoundary>
  );
};

export default SmSSettingsForm;
