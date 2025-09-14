import { type FullCompany } from '@timeslotter/validation-schemas/api/company';
import {
  type NotificationEvent,
  emailNotificationConfigSchema,
  emailServerConfigSchema,
  nullableEmailNotificationConfigSchema
} from '@timeslotter/validation-schemas/api/emailNotification';
import { basicError } from '@timeslotter/validation-schemas/common';
import {
  type EmailNotificationEventData,
  type EmailServerData,
  deleteEmailServerConfigSchema
} from '@timeslotter/validation-schemas/forms/email';

import { RequestMethod } from './core/constants';

export const changeEmailServerConfig = (
  companyId: FullCompany['id'],
  data: EmailServerData
) => {
  return {
    path: `/email-server-config/${companyId}`,
    method: RequestMethod.PUT,
    successSchema: emailServerConfigSchema,
    errorSchema: basicError,
    data
  };
};

export const deleteEmailServerConfig = (companyId: FullCompany['id']) => {
  return {
    path: `email-server-config/${companyId}`,
    method: RequestMethod.DELETE,
    successSchema: deleteEmailServerConfigSchema,
    errorSchema: basicError
  };
};

export const changeEmailNotificationConfig = (
  companyId: FullCompany['id'],
  notificationEventId: NotificationEvent['id'],
  data: EmailNotificationEventData
) => {
  return {
    path: `email-notifications/config/${companyId}/${notificationEventId}`,
    method: RequestMethod.PUT,
    successSchema: emailNotificationConfigSchema,
    errorSchema: basicError,
    data
  };
};

export const getEmailNotificationConfigByCompanyAndEventId = (
  companyId: FullCompany['id'],
  notificationEventId: NotificationEvent['id']
) => {
  return {
    path: `email-notifications/config/${companyId}/${notificationEventId}`,
    method: RequestMethod.GET,
    successSchema: nullableEmailNotificationConfigSchema,
    errorSchema: basicError
  };
};
