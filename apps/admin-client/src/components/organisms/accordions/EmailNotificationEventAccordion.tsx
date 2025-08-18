'use client';

import type { FullCompany } from '@timeslotter/validation-schemas/api/company';
import { useState } from 'react';

import { useEmailNotificationEvent } from '@/hooks/email-notifcation/emailNotificationQueries';

import { Spinner } from '@/components/molecules/status-indicators/Spinner';

import { EmailNotificationEventForm } from '../forms/EmailNotificationEventForm';
import { Accordion } from './Accordion';

type EmailNotificationAccordionProps = {
  companyData: FullCompany;
  name: string;
  notificationEventId: number;
};

export const EmailNotificationAccordion = ({
  companyData,
  name,
  notificationEventId
}: EmailNotificationAccordionProps) => {
  const [enabled, setEnabled] = useState(false);

  const {
    data: emailNotificationEventsData,
    isLoading,
    refetch
  } = useEmailNotificationEvent(
    companyData.subdomain,
    notificationEventId,
    enabled
  );

  return (
    <Accordion
      key={name}
      title={name}
      onValueChange={async () => {
        if (!enabled) {
          await refetch();
          setEnabled(true);
        }
      }}
    >
      {isLoading ? (
        <Spinner />
      ) : (
        <EmailNotificationEventForm
          companyData={companyData}
          notificationEventName={name}
          notificationEventId={notificationEventId}
          emailNotificationData={
            //  ternary operator to handle empty string
            // for some reason, ts throws an error if we pass an empty string
            !!emailNotificationEventsData
              ? emailNotificationEventsData
              : undefined
          }
        />
      )}
    </Accordion>
  );
};
