import { Injectable } from '@nestjs/common';
import { render } from '@react-email/components';
import { ReservationCreated } from 'transactional/emails/ReservationCreated';
import { ValueOf } from 'type-fest';

import { PrismaService } from '@/common/prisma.service';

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
            companyId: payload.companyId,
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
        // @ts-expect-error this is ugly, but this is made to prevent the decimal price being passed as an object
        // the type for employeeData is not correct, but it's not used in the email
        visits: payload.visits.map((visit) => ({
          ...visit,
          visitParts: visit.visitParts.map((visitPart) => ({
            ...visitPart,
            service: {
              ...visitPart.service,
              unit: visitPart.service.unit
                ? {
                    ...visitPart.service.unit,
                    price: visitPart.service.unit.price.toNumber()
                  }
                : null
            }
          }))
        })),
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
    return await this.getEmailData(
      payload,
      NotificationType.RESERVATION_CONFIRMED
    );
  };

  reservationCancelled = async (payload: ReservationCancelledEvent) => {
    return await this.getEmailData(
      payload,
      NotificationType.RESERVATION_CANCELLED
    );
  };

  visitStatusChanged = async (payload: VisitStatusChangedEvent) => {
    return await this.getEmailData(
      payload,
      NotificationType.VISIT_STATUS_CHANGED
    );
  };

  visitDataChanged = async (payload: VisitDataChangedEvent) => {
    return await this.getEmailData(
      payload,
      NotificationType.VISIT_DATA_CHANGED
    );
  };

  visitCancelled = async (payload: VisitCancelledEvent) => {
    return await this.getEmailData(payload, NotificationType.VISIT_CANCELLED);
  };

  visitPartCancelled = async (payload: VisitPartCancelledEvent) => {
    return await this.getEmailData(
      payload,
      NotificationType.VISIT_PART_CANCELLED
    );
  };
}
