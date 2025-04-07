import { Injectable } from '@nestjs/common';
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
export class SmsNotificationService {
  constructor(private prismaService: PrismaService) {}

  private async getSmsData<T extends NotificationEvent>(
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

    if (!emailNotificationConfig) return null;

    return {
      subject: emailNotificationConfig.subject,
      body: emailNotificationConfig.emailBody,
      enabledForClient: emailNotificationConfig.enabledForClient,
      enabledForEmployee: emailNotificationConfig.enabledForEmployee,
      emailBody: emailNotificationConfig.emailBody // TEMPORARY: to be removed
    };
  }

  reservationCreated = async (payload: ReservationCreatedEvent) => {
    return await this.getSmsData(payload, NotificationType.RESERVATION_CREATED);
  };

  reservationConfirmed = async (payload: ReservationConfirmedEvent) => {
    return await this.getSmsData(
      payload,
      NotificationType.RESERVATION_CONFIRMED
    );
  };

  reservationCancelled = async (payload: ReservationCancelledEvent) => {
    return await this.getSmsData(
      payload,
      NotificationType.RESERVATION_CANCELLED
    );
  };

  visitStatusChanged = async (payload: VisitStatusChangedEvent) => {
    return await this.getSmsData(
      payload,
      NotificationType.VISIT_STATUS_CHANGED
    );
  };

  visitDataChanged = async (payload: VisitDataChangedEvent) => {
    return await this.getSmsData(payload, NotificationType.VISIT_DATA_CHANGED);
  };

  visitCancelled = async (payload: VisitCancelledEvent) => {
    return await this.getSmsData(payload, NotificationType.VISIT_CANCELLED);
  };

  visitPartCancelled = async (payload: VisitPartCancelledEvent) => {
    return await this.getSmsData(
      payload,
      NotificationType.VISIT_PART_CANCELLED
    );
  };
}
