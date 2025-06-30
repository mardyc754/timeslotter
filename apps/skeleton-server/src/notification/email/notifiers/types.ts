import { EmailNotification } from '@prisma/client';

import { Company } from '@/schemas/company';

export type EmailNotificationData = Pick<
  EmailNotification,
  'subject' | 'emailBody' | 'enabledForClient' | 'enabledForEmployee'
>;

export type EmailPayloadSendData = {
  email: string;
  companyId: Company['id'];
};
