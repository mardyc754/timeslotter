import { FullCompany } from '@/schemas/api/company';
import {
  NotificationEvent,
  emailNotificationConfigSchema,
  emailServerConfigSchema,
  nullableEmailNotificationConfigSchema
} from '@/schemas/api/emailNotification';
import { basicError } from '@/schemas/common';
import {
  EmailNotificationEventData,
  EmailServerData
} from '@/schemas/forms/email';

import { handleFetchingData } from './handleFetchingData';

export const changeEmailServerConfig = async (
  companyId: FullCompany['id'],
  data: EmailServerData
) => {
  return await handleFetchingData({
    path: `/email-server-config/${companyId}`,
    method: 'put',
    successSchema: emailServerConfigSchema,
    errorSchema: basicError,
    data
  });
};

export const changeEmailNotificationConfig = async (
  tenantId: string,
  notificationEventId: NotificationEvent['id'],
  data: EmailNotificationEventData
) => {
  return await handleFetchingData({
    path: `email-notifications/config/${notificationEventId}`,
    method: 'put',
    successSchema: emailNotificationConfigSchema,
    errorSchema: basicError,
    data,
    headers: {
      'x-tenant-id': tenantId
    }
  });
};

export const getEmailNotificationConfigByTenantAndEventId = async (
  tenantId: string,
  notificationEventId: NotificationEvent['id']
) => {
  return await handleFetchingData({
    path: `email-notifications/config/${notificationEventId}`,
    method: 'get',
    successSchema: nullableEmailNotificationConfigSchema,
    errorSchema: basicError,
    headers: {
      'x-tenant-id': tenantId
    }
  });
};
