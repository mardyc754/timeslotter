import { FullCompany } from '@/schemas/api/company';
import { NotificationEvent } from '@/schemas/api/emailNotification';
import {
  nullableSmsNotificationConfigSchema,
  smsNotificationConfigSchema
} from '@/schemas/api/smsNotification';
import { basicError } from '@/schemas/common';
import {
  SmsGatewayData,
  SmsNotificationData,
  smsGatewaySchema
} from '@/schemas/forms/sms';

import { RequestMethod } from './core/constants';

export const changeSmsGatewayConfig = (
  companyId: FullCompany['id'],
  data: SmsGatewayData
) => {
  return {
    path: `sms-gateway-config/${companyId}`,
    method: RequestMethod.PUT,
    successSchema: smsGatewaySchema,
    errorSchema: basicError,
    data
  };
};

export const changeSmsNotificationConfig = (
  notificationEventId: NotificationEvent['id'],
  data: SmsNotificationData
) => {
  return {
    path: `sms-notifications/config/${notificationEventId}`,
    method: RequestMethod.PUT,
    successSchema: smsNotificationConfigSchema,
    errorSchema: basicError,
    data
  };
};

export const getSmsNotificationConfigByTenantAndEventId = (
  notificationEventId: NotificationEvent['id']
) => {
  return {
    path: `sms-notifications/config/${notificationEventId}`,
    method: RequestMethod.GET,
    successSchema: nullableSmsNotificationConfigSchema,
    errorSchema: basicError
  };
};
