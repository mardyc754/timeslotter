import { Company } from '@timeslotter/validation-schemas/api/company';
import { EmailNotificationConfig } from '@timeslotter/validation-schemas/api/emailNotification';

export type EmailNotificationData = Pick<
  EmailNotificationConfig,
  'subject' | 'enabledForClient' | 'enabledForEmployee'
> & {
  body: string;
};

export type EmailPayloadSendData = {
  email: string;
  companyId: Company['id'];
};
