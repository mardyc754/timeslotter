import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

import { getCurrentUserAndCompanySsr } from '@/server/company';
import { getAllNotificationEventsSsr } from '@/server/notificationEvent';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { SmsNotificationAccordion } from '@/components/organisms/accordions/SmsNotificationEventAccordion';
import { NotificationEventsCard } from '@/components/organisms/forms/NotificationEventsCard';
import { SMSGatewayForm } from '@/components/organisms/forms/SMSGatewayForm';

export const metadata: Metadata = {
  title: 'Configure SMS notifications | Timeslotter',
  description: 'Configure SMS notifications for your company in Timeslotter.'
};

const SmSSettingsForm = async () => {
  const { companyData } = await getCurrentUserAndCompanySsr();

  const tenantId = companyData?.subdomain;

  if (!tenantId) {
    return redirect('/admin');
  }

  const notificationEvents = await getAllNotificationEventsSsr(tenantId);

  return (
    <WrapperWithHeading title="SMS notification settings">
      <SMSGatewayForm companyData={companyData} />

      <NotificationEventsCard
        title="Configure SMS Notification Events"
        accordionComponent={SmsNotificationAccordion}
        data={notificationEvents ?? []}
        companyData={companyData}
      />
    </WrapperWithHeading>
  );
};

export default SmSSettingsForm;
