'use client';

import { useCompany } from '@/hooks/company/companyQueries';
import { useNotificationEvents } from '@/hooks/notification-events/notificationEventsQueries';

import { SmsNotificationAccordion } from '../accordions/SmsNotificationEventAccordion';
import { CardWrapper } from '../layout/CardWrapper';
import { SMSNotificationEventForm } from './SMSNotificationEventForm';

export const SMSNotificationEventsCard = () => {
  const { data: emailNotificationEventsData } = useNotificationEvents();
  const { data: companyData } = useCompany(1); // TODO: Hardcoded ID for now, make it dynamic

  return (
    <CardWrapper cardTitle="Configure SMS Notification Events">
      {emailNotificationEventsData &&
        Object.values(emailNotificationEventsData).map(
          ({ name, id }) =>
            companyData && (
              <SmsNotificationAccordion
                key={name}
                name={name}
                companyData={companyData}
                notificationEventId={id}
              />
            )
        )}
    </CardWrapper>
  );
};
