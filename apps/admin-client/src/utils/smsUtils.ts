import type { NotificationEvent } from '@timeslotter/validation-schemas/api/emailNotification';

import { smsParameters } from '@/constants/mappings';

export const filterSmsParametersByNotificationEventType = (
  notificationEventType: NotificationEvent['name']
): Record<string, string> => {
  switch (notificationEventType) {
    case 'Reservation created':
      return {
        reservationCode: smsParameters.reservationCode,
        reservationStatus: smsParameters.reservationStatus,
        reservationStartDate: smsParameters.reservationStartDate,
        reservationEndDate: smsParameters.reservationEndDate
      };
    case 'Reservation confirmed':
      return {
        reservationCode: smsParameters.reservationCode,
        reservationStatus: smsParameters.reservationStatus,
        reservationStartDate: smsParameters.reservationStartDate,
        reservationEndDate: smsParameters.reservationEndDate
      };
    case 'Reservation cancelled':
      return {
        reservationCode: smsParameters.reservationCode,
        reservationStatus: smsParameters.reservationStatus,
        reservationStartDate: smsParameters.reservationStartDate,
        reservationEndDate: smsParameters.reservationEndDate
      };
    case 'Visit status changed':
      return {
        visitStartDate: smsParameters.visitStartDate,
        visitEndDate: smsParameters.visitEndDate,
        visitOldStatus: smsParameters.visitOldStatus,
        visitNewStatus: smsParameters.visitNewStatus
      };
    case 'Visit data changed':
      return {
        oldVisitStartDate: smsParameters.oldVisitStartDate,
        oldVisitEndDate: smsParameters.oldVisitEndDate,
        visitStartDate: smsParameters.visitStartDate,
        visitEndDate: smsParameters.visitEndDate
      };
    case 'Visit cancelled':
      return {
        visitStartDate: smsParameters.visitStartDate,
        visitEndDate: smsParameters.visitEndDate,
        visitStatus: smsParameters.visitStatus
      };
    case 'Visit part cancelled':
      return {
        visitPartStartDate: smsParameters.visitPartStartDate,
        visitPartEndDate: smsParameters.visitPartEndDate
      };
    default:
      return {};
  }
};
