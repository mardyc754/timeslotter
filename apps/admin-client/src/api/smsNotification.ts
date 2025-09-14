import {
  type Company,
  type FullCompany
} from '@timeslotter/validation-schemas/api/company';
import { type NotificationEvent } from '@timeslotter/validation-schemas/api/emailNotification';
import {
  nullableSmsNotificationConfigSchema,
  smsNotificationConfigSchema
} from '@timeslotter/validation-schemas/api/smsNotification';
import { basicError } from '@timeslotter/validation-schemas/common';
import {
  type SmsGatewayData,
  type SmsNotificationData,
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
  companyId: Company['id'],
  notificationEventId: NotificationEvent['id'],
  data: SmsNotificationData
) => {
  return {
    path: `sms-notifications/config/${companyId}/${notificationEventId}`,
    method: RequestMethod.PUT,
    successSchema: smsNotificationConfigSchema,
    errorSchema: basicError,
    data
  };
};

export const getSmsNotificationConfigByCompanyAndEventId = (
  companyId: Company['id'],
  notificationEventId: NotificationEvent['id']
) => {
  return {
    path: `sms-notifications/config/${companyId}/${notificationEventId}`,
    method: RequestMethod.GET,
    successSchema: nullableSmsNotificationConfigSchema,
    errorSchema: basicError
  };
};
