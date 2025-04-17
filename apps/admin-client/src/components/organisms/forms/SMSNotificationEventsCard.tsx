'use client';

import { useCompany } from '@/hooks/company/companyQueries';
import { useNotificationEvents } from '@/hooks/notification-events/notificationEventsQueries';

import { Accordion } from '../accordions/Accordion';
import { CardWrapper } from '../layout/CardWrapper';
import { SMSNotificationEventForm } from './SMSNotificationEventForm';

export const SMSNotificationEventsCard = () => {
  const { data: emailNotificationEventsData } = useNotificationEvents();
  const { data: companyData } = useCompany(1); // TODO: Hardcoded ID for now, make it dynamic

  return (
    <CardWrapper cardTitle="Configure SMS Notification Events">
      {emailNotificationEventsData &&
        Object.values(emailNotificationEventsData).map(({ name, id }) => (
          <Accordion key={name} title={name}>
            {companyData && (
              <SMSNotificationEventForm
                companyData={companyData}
                notificationEventId={id}
                notificationEventName={name}
              />
            )}
          </Accordion>
        ))}
    </CardWrapper>
  );
};
