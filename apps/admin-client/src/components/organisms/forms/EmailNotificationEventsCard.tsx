'use client';

import { useCompany } from '@/hooks/company/companyQueries';
import { useNotificationEvents } from '@/hooks/notification-events/notificationEventsQueries';

import { EmailNotificationAccordion } from '../accordions/EmailNotificationEventAccordion';
import { CardWrapper } from '../layout/CardWrapper';

export const EmailNotificationEventsCard = () => {
  const { data: emailNotificationEventsData } = useNotificationEvents();
  const { data: companyData } = useCompany(1); // TODO: Hardcoded ID for now, make it dynamic

  return (
    <CardWrapper cardTitle="Configure Email Notification Events">
      {emailNotificationEventsData &&
        Object.values(emailNotificationEventsData).map(
          ({ name, id }) =>
            companyData && (
              <EmailNotificationAccordion
                key={name}
                companyData={companyData}
                name={name}
                notificationEventId={id}
              />
            )
        )}
    </CardWrapper>
  );
};
