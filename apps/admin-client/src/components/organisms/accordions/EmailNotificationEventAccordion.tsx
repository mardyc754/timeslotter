'use client';

import type { FullCompany } from '@timeslotter/validation-schemas/api/company';
import { useState } from 'react';

import { useCompany } from '@/hooks/company/queries';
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
  const { data: updatedCompanyData } = useCompany(companyData?.subdomain);

  const [enabled, setEnabled] = useState(false);

  const {
    data: emailNotificationEventsData,
    isLoading,
    refetch
  } = useEmailNotificationEvent(companyData.id, notificationEventId, enabled);

  const formComponent = updatedCompanyData?.emailServerConfig ? (
    <EmailNotificationEventForm
      companyData={companyData}
      notificationEventName={name}
      notificationEventId={notificationEventId}
      emailNotificationData={
        //  ternary operator to handle empty string
        // for some reason, ts throws an error if we pass an empty string
        !!emailNotificationEventsData ? emailNotificationEventsData : undefined
      }
    />
  ) : (
    <p>Configure email server first to edit email notifications</p>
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
      {isLoading ? <Spinner /> : formComponent}
    </Accordion>
  );
};
