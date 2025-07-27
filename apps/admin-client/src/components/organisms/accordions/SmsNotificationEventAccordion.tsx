'use client';

import { FullCompany } from '@timeslotter/validation-schemas/api/company';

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
  const { data: smsNotificationEventsData, isLoading } =
    useSmsNotificationEvent(companyData.subdomain, notificationEventId);

  return (
    <Accordion key={name} title={name}>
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
