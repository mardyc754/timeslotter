import { Company } from '@timeslotter/validation-schemas/api/company';
import { SmsNotificationConfig } from '@timeslotter/validation-schemas/api/smsNotification';

export type SmsNotificationData = Pick<
  SmsNotificationConfig,
  'body' | 'enabledForClient' | 'enabledForEmployee'
>;

export type SmsPayloadSendData = {
  to: string | null;
  companyId: Company['id'];
};

export type SmsParameters = {
  reservationCode?: string;
  reservationStatus?: string;
  reservationStartDate?: string;
  reservationEndDate?: string;
  visitStartDate?: string;
  visitEndDate?: string;
  oldVisitStartDate?: string;
  oldVisitEndDate?: string;
  visitStatus?: string;
  visitOldStatus?: string;
  visitNewStatus?: string;
  visitPartStartDate?: string;
  visitPartEndDate?: string;
};
