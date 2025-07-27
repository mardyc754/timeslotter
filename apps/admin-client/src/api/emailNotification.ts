import { FullCompany } from '@timeslotter/validation-schemas/api/company';
import {
  NotificationEvent,
  emailNotificationConfigSchema,
  emailServerConfigSchema,
  nullableEmailNotificationConfigSchema
} from '@timeslotter/validation-schemas/api/emailNotification';
import { basicError } from '@timeslotter/validation-schemas/common';
import {
  EmailNotificationEventData,
  EmailServerData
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

export const changeEmailNotificationConfig = (
  notificationEventId: NotificationEvent['id'],
  data: EmailNotificationEventData
) => {
  return {
    path: `email-notifications/config/${notificationEventId}`,
    method: RequestMethod.PUT,
    successSchema: emailNotificationConfigSchema,
    errorSchema: basicError,
    data
  };
};

export const getEmailNotificationConfigByTenantAndEventId = (
  notificationEventId: NotificationEvent['id']
) => {
  return {
    path: `email-notifications/config/${notificationEventId}`,
    method: RequestMethod.GET,
    successSchema: nullableEmailNotificationConfigSchema,
    errorSchema: basicError
  };
};
