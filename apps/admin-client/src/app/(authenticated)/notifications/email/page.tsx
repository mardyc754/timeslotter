import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

import { getCurrentUserAndCompanySsr } from '@/server/company';
import { getAllNotificationEventsSsr } from '@/server/notificationEvent';

import { WrapperWithHeading } from '@/components/atoms/wrappers/WrapperWithMainHeading';
import { EmailNotificationAccordion } from '@/components/organisms/accordions/EmailNotificationEventAccordion';
import { EmailServerForm } from '@/components/organisms/forms/EmailServerForm';
import { NotificationEventsCard } from '@/components/organisms/forms/NotificationEventsCard';

import { isAdminUser } from '@/utils/userUtils';

export const metadata: Metadata = {
  title: 'Configure Email Notifications | Timeslotter',
  description: 'Configure email notifications for your company on Timeslotter'
};

const EmailSettingsForm = async () => {
  const [{ companyData, userData }, notificationEvents] = await Promise.all([
    getCurrentUserAndCompanySsr(),
    getAllNotificationEventsSsr()
  ]);

  if (!isAdminUser(userData)) {
    return redirect('/sign-in');
  }

  return (
    <WrapperWithHeading title="Email notifications">
      <EmailServerForm companyData={companyData} />
      <NotificationEventsCard
        title="Configure Email Notification Events"
        accordionComponent={EmailNotificationAccordion}
        data={notificationEvents ?? []}
        companyData={companyData}
      />
    </WrapperWithHeading>
  );
};

export default EmailSettingsForm;
