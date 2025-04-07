import { Company, EmailNotification } from '@prisma/client';

export type EmailNotificationData = Pick<
  EmailNotification,
  'subject' | 'emailBody' | 'enabledForClient' | 'enabledForEmployee'
>;

export type EmailPayloadSendData = {
  email: string;
  companyId: Company['id'];
};
