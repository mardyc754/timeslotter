'use client';

import type { FullCompany } from '@timeslotter/validation-schemas/api/company';
import { useState } from 'react';

import { useSmsNotificationEvent } from '@/hooks/sms-notification/smsNotificationQueries';

import { Spinner } from '@/components/molecules/status-indicators/Spinner';

import { SMSNotificationEventForm } from '../forms/SMSNotificationEventForm';
import { Accordion } from './Accordion';

type EmailNotificationAccordionProps = {
  companyData: FullCompany;
  name: string;
  notificationEventId: number;
};

export const SmsNotificationAccordion = ({
  companyData,
  name,
  notificationEventId
}: EmailNotificationAccordionProps) => {
  const [enabled, setEnabled] = useState(false);

  const {
    data: smsNotificationEventsData,
    isLoading,
    refetch
  } = useSmsNotificationEvent(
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
        <SMSNotificationEventForm
          companyData={companyData}
          notificationEventName={name}
          notificationEventId={notificationEventId}
          smsNotificationData={
            !!smsNotificationEventsData ? smsNotificationEventsData : undefined
          }
        />
      )}
    </Accordion>
  );
};
