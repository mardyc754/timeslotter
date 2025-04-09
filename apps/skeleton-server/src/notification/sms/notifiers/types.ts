import { Company, SmsNotification } from '@prisma/client';

export type SmsNotificationData = Pick<
  SmsNotification,
  'body' | 'enabledForClient' | 'enabledForEmployee'
>;

export type SmsPayloadSendData = {
  to: string | null;
  companyId: Company['id'];
};
