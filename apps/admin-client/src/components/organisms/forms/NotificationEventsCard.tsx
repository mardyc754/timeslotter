'use client';

import { type FullCompany } from '@timeslotter/validation-schemas/api/company';
import { type NotificationEvent } from '@timeslotter/validation-schemas/api/emailNotification';
import React from 'react';

import { CardWrapper } from '../layout/CardWrapper';

type EmailNotificationEventsCardProps = {
  data: NotificationEvent[];
  companyData?: FullCompany;
  title: string;
  accordionComponent: ({
    companyData,
    name,
    notificationEventId
  }: {
    companyData: FullCompany;
    name: string;
    notificationEventId: NotificationEvent['id'];
  }) => React.JSX.Element;
};

export const NotificationEventsCard = ({
  data = [],
  companyData,
  title,
  accordionComponent: AccordionComponent
}: EmailNotificationEventsCardProps) => {
  return (
    <CardWrapper cardTitle={title}>
      {data &&
        Object.values(data).map(
          ({ name, id }) =>
            companyData && (
              <AccordionComponent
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
