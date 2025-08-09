import { EmailNotification } from '@timeslotter/skeleton-db';
import { Company } from '@timeslotter/validation-schemas/api/company';

export type EmailNotificationData = Pick<
  EmailNotification,
  'subject' | 'emailBody' | 'enabledForClient' | 'enabledForEmployee'
>;

export type EmailPayloadSendData = {
  email: string;
  companyId: Company['id'];
};
