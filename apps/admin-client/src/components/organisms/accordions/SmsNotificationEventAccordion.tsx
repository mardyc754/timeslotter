'use client';

import type { FullCompany } from '@timeslotter/validation-schemas/api/company';
import { useState } from 'react';

import { useCompany } from '@/hooks/company/queries';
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
  const { data: updatedCompanyData } = useCompany(companyData?.subdomain);

  const [enabled, setEnabled] = useState(false);

  const {
    data: smsNotificationEventsData,
    isLoading,
    refetch
  } = useSmsNotificationEvent(companyData.id, notificationEventId, enabled);

  const formComponent = updatedCompanyData?.smsGatewayConfig ? (
    <SMSNotificationEventForm
      companyData={companyData}
      notificationEventName={name}
      notificationEventId={notificationEventId}
      smsNotificationData={
        !!smsNotificationEventsData ? smsNotificationEventsData : undefined
      }
    />
  ) : (
    <p>Configure SMS gateway first to edit SMS notifications</p>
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
