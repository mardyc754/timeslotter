import { FullCompany } from '@timeslotter/validation-schemas/api/company';
import { NotificationEvent } from '@timeslotter/validation-schemas/api/emailNotification';
import {
  nullableSmsNotificationConfigSchema,
  smsNotificationConfigSchema
} from '@timeslotter/validation-schemas/api/smsNotification';
import { basicError } from '@timeslotter/validation-schemas/common';
import {
  SmsGatewayData,
  SmsNotificationData,
  smsGatewaySchema
} from '@timeslotter/validation-schemas/forms/sms';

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
