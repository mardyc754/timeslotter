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

import { handleFetchingData } from './handleFetchingData';

export const changeSmsGatewayConfig = async (
  companyId: FullCompany['id'],
  data: SmsGatewayData
) => {
  return await handleFetchingData({
    path: `sms-gateway-config/${companyId}`,
    method: 'put',
    successSchema: smsGatewaySchema,
    errorSchema: basicError,
    data
  });
};

export const changeSmsNotificationConfig = async (
  tenantId: string,
  notificationEventId: NotificationEvent['id'],
  data: SmsNotificationData
) => {
  return await handleFetchingData({
    path: `sms-notifications/config/${notificationEventId}`,
    method: 'put',
    successSchema: smsNotificationConfigSchema,
    errorSchema: basicError,
    data,
    headers: {
      'x-tenant-id': tenantId
    }
  });
};

export const getSmsNotificationConfigByTenantAndEventId = async (
  tenantId: string,
  notificationEventId: NotificationEvent['id']
) => {
  return await handleFetchingData({
    path: `sms-notifications/config/${notificationEventId}`,
    method: 'get',
    successSchema: nullableSmsNotificationConfigSchema,
    errorSchema: basicError,
    headers: {
      'x-tenant-id': tenantId
    }
  });
};
