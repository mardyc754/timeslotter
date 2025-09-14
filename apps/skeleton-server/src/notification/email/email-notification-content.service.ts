import { PrismaService } from '@/tenancy/prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import { render } from '@react-email/components';
import {
  ReservationCancelled,
  ReservationConfirmed,
  ReservationCreated,
  ReservationPaid,
  VisitCancelled,
  VisitDataChanged,
  VisitPaid,
  VisitPartCancelled,
  VisitStatusChanged
} from '@timeslotter/email-templates';
import { JSX } from 'react';
import { ValueOf } from 'type-fest';

import {
  convertPriceToNumberFromVisit,
  convertPriceToNumberFromVisitPart
} from '@/utils/visitUtils';

import { NotificationContentHandler } from '../base/NotificationContentHandler';
import { NotificationType } from '../common/constants';
import { NotificationEvent } from '../events/notification.event';
import { ReservationCancelledEvent } from '../events/reservation-cancelled.event';
import { ReservationConfirmedEvent } from '../events/reservation-confirmed.event';
import { ReservationCreatedEvent } from '../events/reservation-created.event';
import { ReservationPaidEvent } from '../events/reservation-paid.event';
import { VisitCancelledEvent } from '../events/visit-cancelled.event';
import { VisitDataChangedEvent } from '../events/visit-data-changed.event';
import { VisitPaidEvent } from '../events/visit-paid.event';
import { VisitPartCancelledEvent } from '../events/visit-part-cancelled.event';
import { VisitStatusChangedEvent } from '../events/visit-status-changed.event';
import { EmailNotificationData } from './notifiers/types';

@Injectable()
export class EmailNotificationContentService
  implements NotificationContentHandler<EmailNotificationData>
{
  constructor(private readonly tenantService: PrismaService) {}

  private async getEmailData<T extends NotificationEvent>(
    payload: T,
    notificationType: ValueOf<typeof NotificationType>,
    EmailBodyComponent: JSX.Element
  ) {
    const prisma = await this.tenantService.getPrismaClient(
      payload.companyData.subdomain
    );

    const notificationEvent = await prisma.notificationEvent.findFirst({
      where: {
        name: notificationType
      }
    });

    if (!notificationEvent) return null;

    const emailNotificationConfig = await prisma.emailNotification.findUnique({
      where: {
        notificationEventId: notificationEvent.id
      }
    });

    if (!emailNotificationConfig) return null;

    const emailHTML = await render(EmailBodyComponent);

    return {
      subject: emailNotificationConfig.subject,
      body: emailHTML,
      enabledForClient: emailNotificationConfig.enabledForClient,
      enabledForEmployee: emailNotificationConfig.enabledForEmployee
    };
  }

  reservationCreated = async (payload: ReservationCreatedEvent) => {
    return await this.getEmailData(
      payload,
      NotificationType.RESERVATION_CREATED,
      ReservationCreated({
        reservationName: payload.reservationName,
        clientData: payload.clientData,
        visits: payload.visits.map(convertPriceToNumberFromVisit),
        frequency: payload.frequency,
        companyData: payload.companyData
      })
    );
  };

  reservationPaid = async (payload: ReservationPaidEvent) => {
    return await this.getEmailData(
      payload,
      NotificationType.RESERVATION_PAID,
      ReservationPaid({
        reservationName: payload.reservationName,
        clientData: payload.clientData,
        visits: payload.visits.map(convertPriceToNumberFromVisit),
        frequency: payload.frequency,
        companyData: payload.companyData
      })
    );
  };

  reservationConfirmed = async (payload: ReservationConfirmedEvent) => {
    return await this.getEmailData(
      payload,
      NotificationType.RESERVATION_CONFIRMED,
      ReservationConfirmed({
        reservationName: payload.reservation.name,
        clientData: payload.reservation.client,
        visits: payload.reservation.visits.map(convertPriceToNumberFromVisit),
        frequency: payload.reservation.frequency,
        companyData: payload.companyData
      })
    );
  };

  reservationCancelled = async (payload: ReservationCancelledEvent) => {
    return await this.getEmailData(
      payload,
      NotificationType.RESERVATION_CANCELLED,
      ReservationCancelled({
        reservationName: payload.reservation.name,
        clientData: payload.reservation.client,
        visits: payload.reservation.visits.map(convertPriceToNumberFromVisit),
        frequency: payload.reservation.frequency,
        companyData: payload.companyData
      })
    );
  };

  visitStatusChanged = async (payload: VisitStatusChangedEvent) => {
    return await this.getEmailData(
      payload,
      NotificationType.VISIT_STATUS_CHANGED,
      VisitStatusChanged({
        reservationName: payload.reservationName,
        visitData: convertPriceToNumberFromVisit(payload.visit),
        companyData: payload.companyData,
        newStatus: payload.newStatus
      })
    );
  };

  visitPaid = async (payload: VisitPaidEvent) => {
    return await this.getEmailData(
      payload,
      NotificationType.VISIT_PAID,
      // TODO: change template
      VisitPaid({
        reservationName: payload.reservationName,
        visitData: convertPriceToNumberFromVisit(payload.visit),
        companyData: payload.companyData
      })
    );
  };

  visitDataChanged = async (payload: VisitDataChangedEvent) => {
    return await this.getEmailData(
      payload,
      NotificationType.VISIT_DATA_CHANGED,
      VisitDataChanged({
        reservationName: payload.reservationName,
        oldVisitData: convertPriceToNumberFromVisit(payload.oldVisit),
        newVisitData: convertPriceToNumberFromVisit(payload.newVisit),
        companyData: payload.companyData
      })
    );
  };

  visitCancelled = async (payload: VisitCancelledEvent) => {
    return await this.getEmailData(
      payload,
      NotificationType.VISIT_CANCELLED,
      VisitCancelled({
        reservationName: payload.reservationName,
        visitData: convertPriceToNumberFromVisit(payload.visit),
        companyData: payload.companyData
      })
    );
  };

  visitPartCancelled = async (payload: VisitPartCancelledEvent) => {
    return await this.getEmailData(
      payload,
      NotificationType.VISIT_PART_CANCELLED,
      VisitPartCancelled({
        reservationName: payload.reservationName,
        visitData: convertPriceToNumberFromVisitPart(payload.visitPart),
        companyData: payload.companyData
      })
    );
  };
}
