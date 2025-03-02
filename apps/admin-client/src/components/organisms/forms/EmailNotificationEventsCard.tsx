'use client';

import { notificationEventType } from '@/constants/mappings';

import { Company } from '@/schemas/api/company';

import { Accordion } from '../accordions/Accordion';
import { CardWrapper } from '../layout/CardWrapper';
import { EmailNotificationEventForm } from './EmailNotificationEventForm';

type EmailNotificationEventsCardProps = {
  companyData: Company;
};

export const EmailNotificationEventsCard = ({
  companyData
}: EmailNotificationEventsCardProps) => {
  return (
    <CardWrapper cardTitle="Configure Email Notification Events">
      {Object.values(notificationEventType).map((type) => (
        <Accordion key={type} title={type}>
          <EmailNotificationEventForm companyData={companyData} />
        </Accordion>
      ))}
    </CardWrapper>
  );
};
