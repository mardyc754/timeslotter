'use client';

import { useCompany } from '@/hooks/company/companyQueries';
import { useNotificationEvents } from '@/hooks/notification-events/notificationEventsQueries';

import { Accordion } from '../accordions/Accordion';
import { CardWrapper } from '../layout/CardWrapper';
import { EmailNotificationEventForm } from './EmailNotificationEventForm';

export const EmailNotificationEventsCard = () => {
  const { data: emailNotificationEventsData } = useNotificationEvents();
  const { data: companyData } = useCompany(1); // TODO: Hardcoded ID for now, make it dynamic

  return (
    <CardWrapper cardTitle="Configure Email Notification Events">
      {emailNotificationEventsData &&
        Object.values(emailNotificationEventsData).map(({ name, id }) => (
          <Accordion key={name} title={name}>
            {companyData && (
              <EmailNotificationEventForm
                companyData={companyData}
                notificationEventName={name}
                notificationEventId={id}
              />
            )}
          </Accordion>
        ))}
    </CardWrapper>
  );
};
