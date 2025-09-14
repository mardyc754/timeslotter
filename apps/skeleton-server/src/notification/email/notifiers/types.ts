import { EmailNotification } from '@timeslotter/skeleton-db';
import { Company } from '@timeslotter/validation-schemas/api/company';

export type EmailNotificationData = Pick<
  EmailNotification,
  'subject' | 'enabledForClient' | 'enabledForEmployee'
> & {
  body: string;
};

export type EmailPayloadSendData = {
  email: string;
  companyId: Company['id'];
};
