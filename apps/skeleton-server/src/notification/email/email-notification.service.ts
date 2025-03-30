import { Injectable } from '@nestjs/common';
import { render } from '@react-email/components';
import {
  ReservationCancelled,
  ReservationConfirmed,
  ReservationCreated,
  VisitCancelled,
  VisitDataChanged,
  VisitStatusChanged
} from 'transactional/emails';
import { ValueOf } from 'type-fest';

import { PrismaService } from '@/common/prisma.service';

import { convertPriceToNumberFromVisit } from '@/utils/visitUtils';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from '../events/notification.event';
import { ReservationCancelledEvent } from '../events/reservation-cancelled.event';
import { ReservationConfirmedEvent } from '../events/reservation-confirmed.event';
import { ReservationCreatedEvent } from '../events/reservation-created.event';
import { VisitCancelledEvent } from '../events/visit-cancelled.event';
import { VisitDataChangedEvent } from '../events/visit-data-changed.event';
import { VisitPartCancelledEvent } from '../events/visit-part-cancelled.event';
import { VisitStatusChangedEvent } from '../events/visit-status-changed.event';

@Injectable()
export class EmailNotificationService {
  constructor(private prismaService: PrismaService) {}

  private async getEmailData<T extends NotificationEvent>(
    payload: T,
    notificationType: ValueOf<typeof NotificationType>
  ) {
    const notificationEvent =
      await this.prismaService.notificationEvent.findFirst({
        where: {
          name: notificationType
        }
      });

    if (!notificationEvent) return null;

    const emailNotificationConfig =
      await this.prismaService.emailNotification.findUnique({
        where: {
          companyId_notificationEventId: {
            companyId: payload.companyData.id,
            notificationEventId: notificationEvent.id
          }
        }
      });

    return emailNotificationConfig
      ? {
          subject: emailNotificationConfig.subject,
          emailBody: emailNotificationConfig.emailBody,
          enabledForClient: emailNotificationConfig.enabledForClient,
          enabledForEmployee: emailNotificationConfig.enabledForEmployee
        }
      : null;
  }

  reservationCreated = async (payload: ReservationCreatedEvent) => {
    const emailData = await this.getEmailData(
      payload,
      NotificationType.RESERVATION_CREATED
    );

    const emailHTML = await render(
      ReservationCreated({
        reservationName: payload.reservationName,
        clientData: payload.clientData,
        visits: payload.visits.map(convertPriceToNumberFromVisit),
        frequency: payload.frequency,
        companyData: payload.companyData
      })
    );

    return emailData
      ? {
          ...emailData,
          emailBody: emailHTML
        }
      : null;
  };

  reservationConfirmed = async (payload: ReservationConfirmedEvent) => {
    const emailData = await this.getEmailData(
      payload,
      NotificationType.RESERVATION_CONFIRMED
    );

    if (!emailData) return null;

    const emailHTML = await render(
      ReservationConfirmed({
        reservationName: payload.reservation.name,
        clientData: payload.reservation.client,
        visits: payload.reservation.visits.map(convertPriceToNumberFromVisit),
        frequency: payload.reservation.frequency,
        companyData: payload.companyData
      })
    );

    return {
      ...emailData,
      emailBody: emailHTML
    };
  };

  reservationCancelled = async (payload: ReservationCancelledEvent) => {
    const emailData = await this.getEmailData(
      payload,
      NotificationType.RESERVATION_CANCELLED
    );

    if (!emailData) return null;

    const emailHTML = await render(
      ReservationCancelled({
        reservationName: payload.reservation.name,
        clientData: payload.reservation.client,
        visits: payload.reservation.visits.map(convertPriceToNumberFromVisit),
        frequency: payload.reservation.frequency,
        companyData: payload.companyData
      })
    );

    return {
      ...emailData,
      emailBody: emailHTML
    };
  };

  visitStatusChanged = async (payload: VisitStatusChangedEvent) => {
    const emailData = await this.getEmailData(
      payload,
      NotificationType.VISIT_STATUS_CHANGED
    );

    if (!emailData) return null;

    const emailHTML = await render(
      VisitStatusChanged({
        reservationName: payload.reservationName,
        visitData: convertPriceToNumberFromVisit(payload.visit),
        companyData: payload.companyData,
        newStatus: payload.newStatus,
        clientData: payload.clientData
      })
    );

    return {
      ...emailData,
      emailBody: emailHTML
    };
  };

  visitDataChanged = async (payload: VisitDataChangedEvent) => {
    const emailData = await this.getEmailData(
      payload,
      NotificationType.VISIT_DATA_CHANGED
    );

    if (!emailData) return null;

    const emailHTML = await render(
      VisitDataChanged({
        reservationName: payload.reservationName,
        clientData: payload.clientData,
        oldVisitData: convertPriceToNumberFromVisit(payload.oldVisit),
        newVisitData: convertPriceToNumberFromVisit(payload.newVisit),
        companyData: payload.companyData
      })
    );

    return {
      ...emailData,
      emailBody: emailHTML
    };
  };

  visitCancelled = async (payload: VisitCancelledEvent) => {
    const emailData = await this.getEmailData(
      payload,
      NotificationType.VISIT_CANCELLED
    );

    if (!emailData) return null;

    const emailHTML = await render(
      VisitCancelled({
        reservationName: payload.reservationName,
        visitData: convertPriceToNumberFromVisit(payload.visit),
        companyData: payload.companyData
      })
    );

    return {
      ...emailData,
      emailBody: emailHTML
    };
  };

  visitPartCancelled = async (payload: VisitPartCancelledEvent) => {
    return await this.getEmailData(
      payload,
      NotificationType.VISIT_PART_CANCELLED
    );
  };
}
