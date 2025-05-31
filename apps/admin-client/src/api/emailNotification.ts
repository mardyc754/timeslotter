import { Company } from '@/schemas/api/company';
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
  companyId: Company['id'],
  data: EmailServerData
) => {
  return await handleFetchingData({
    path: `/email-notifications/email-server-config/${companyId}`,
    method: 'put',
    successSchema: emailServerConfigSchema,
    errorSchema: basicError,
    data
  });
};

export const changeEmailNotificationConfig = async (
  companyId: Company['id'],
  notificationEventId: NotificationEvent['id'],
  data: EmailNotificationEventData
) => {
  return await handleFetchingData({
    path: `email-notifications/config/${companyId}/${notificationEventId}`,
    method: 'put',
    successSchema: emailNotificationConfigSchema,
    errorSchema: basicError,
    data
  });
};

export const getEmailNotificationConfigByCompanyAndEventId = async (
  companyId: Company['id'],
  notificationEventId: NotificationEvent['id']
) => {
  return await handleFetchingData({
    path: `email-notifications/config/${companyId}/${notificationEventId}`,
    method: 'get',
    successSchema: nullableEmailNotificationConfigSchema,
    errorSchema: basicError
  });
};
