import { Company } from '@/schemas/api/company';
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

import { handleFetchingData } from './handleFetchingData';

export const changeSmsGatewayConfig = async (
  companyId: Company['id'],
  data: SmsGatewayData
) => {
  return await handleFetchingData({
    path: `sms-notifications/sms-gateway-config/${companyId}`,
    method: 'put',
    successSchema: smsGatewaySchema,
    errorSchema: basicError,
    data
  });
};

export const changeSmsNotificationConfig = async (
  companyId: Company['id'],
  notificationEventId: NotificationEvent['id'],
  data: SmsNotificationData
) => {
  return await handleFetchingData({
    path: `sms-notifications/config/${companyId}/${notificationEventId}`,
    method: 'put',
    successSchema: smsNotificationConfigSchema,
    errorSchema: basicError,
    data
  });
};

export const getSmsNotificationConfigByCompanyAndEventId = async (
  companyId: Company['id'],
  notificationEventId: NotificationEvent['id']
) => {
  return await handleFetchingData({
    path: `sms-notifications/config/${companyId}/${notificationEventId}`,
    method: 'get',
    successSchema: nullableSmsNotificationConfigSchema,
    errorSchema: basicError
  });
};
