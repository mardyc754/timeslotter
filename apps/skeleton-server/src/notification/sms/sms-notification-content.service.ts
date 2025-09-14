import { PrismaService } from '@/tenancy/prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import { displayDateWithHours } from '@timeslotter/date-utils';
import { ValueOf } from 'type-fest';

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
import { SmsParameters } from './notifiers/types';
import { parseSmsBody } from './notifiers/utils';

@Injectable()
export class SmsNotificationContentService
  implements NotificationContentHandler
{
  constructor(private readonly tenantService: PrismaService) {}

  private async getSmsData<T extends NotificationEvent>(
    payload: T,
    notificationType: ValueOf<typeof NotificationType>,
    smsParameters?: SmsParameters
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

    const smsNotificationConfig = await prisma.smsNotification.findUnique({
      where: {
        notificationEventId: notificationEvent.id
      }
    });

    if (!smsNotificationConfig) return null;

    return {
      body: parseSmsBody(smsNotificationConfig.body, smsParameters),
      enabledForClient: smsNotificationConfig.enabledForClient,
      enabledForEmployee: smsNotificationConfig.enabledForEmployee
    };
  }

  reservationCreated = async (payload: ReservationCreatedEvent) => {
    return await this.getSmsData(
      payload,
      NotificationType.RESERVATION_CREATED,
      {
        reservationCode: payload.reservationName,
        reservationStartDate: displayDateWithHours(
          payload.visits[0]?.visitParts[0]?.startDate
        ),
        reservationEndDate: displayDateWithHours(
          payload.visits[0]?.visitParts[0]?.endDate
        )
      }
    );
  };

  reservationPaid = async (payload: ReservationPaidEvent) => {
    return await this.getSmsData(payload, NotificationType.RESERVATION_PAID, {
      reservationCode: payload.reservationName,
      reservationStartDate: displayDateWithHours(
        payload.visits[0]?.visitParts[0]?.startDate
      ),
      reservationEndDate: displayDateWithHours(
        payload.visits[0]?.visitParts[0]?.endDate
      )
    });
  };

  reservationConfirmed = async (payload: ReservationConfirmedEvent) => {
    return await this.getSmsData(
      payload,
      NotificationType.RESERVATION_CONFIRMED,
      {
        reservationCode: payload.reservation.name,
        reservationStartDate: displayDateWithHours(
          payload.reservation.visits[0]?.visitParts[0]?.startDate
        ),
        reservationEndDate: displayDateWithHours(
          payload.reservation.visits[0]?.visitParts[0]?.endDate
        )
      }
    );
  };

  reservationCancelled = async (payload: ReservationCancelledEvent) => {
    return await this.getSmsData(
      payload,
      NotificationType.RESERVATION_CANCELLED,
      {
        reservationCode: payload.reservation.name,
        reservationStartDate: displayDateWithHours(
          payload.reservation.visits[0]?.visitParts[0]?.startDate
        ),
        reservationEndDate: displayDateWithHours(
          payload.reservation.visits[0]?.visitParts[0]?.endDate
        )
      }
    );
  };

  visitStatusChanged = async (payload: VisitStatusChangedEvent) => {
    return await this.getSmsData(
      payload,
      NotificationType.VISIT_STATUS_CHANGED,
      {
        reservationCode: payload.reservationName,
        visitStartDate: displayDateWithHours(
          payload.visit.visitParts[0]?.startDate
        ),
        visitEndDate: displayDateWithHours(
          payload.visit.visitParts[0]?.endDate
        ),
        visitStatus: payload.newStatus
      }
    );
  };

  visitPaid = async (payload: VisitPaidEvent) => {
    return await this.getSmsData(payload, NotificationType.VISIT_PAID, {
      reservationCode: payload.reservationName,
      visitStartDate: displayDateWithHours(
        payload.visit.visitParts[0]?.startDate
      ),
      visitEndDate: displayDateWithHours(payload.visit.visitParts[0]?.endDate)
    });
  };

  visitDataChanged = async (payload: VisitDataChangedEvent) => {
    return await this.getSmsData(payload, NotificationType.VISIT_DATA_CHANGED, {
      reservationCode: payload.reservationName,
      oldVisitStartDate: displayDateWithHours(
        payload.oldVisit.visitParts[0]?.startDate
      ),
      oldVisitEndDate: displayDateWithHours(
        payload.oldVisit.visitParts[0]?.endDate
      ),
      visitStartDate: displayDateWithHours(
        payload.newVisit.visitParts[0]?.startDate
      ),
      visitEndDate: displayDateWithHours(
        payload.newVisit.visitParts[0]?.endDate
      ),
      visitStatus: payload.newVisit.visitParts[0]?.status
    });
  };

  visitCancelled = async (payload: VisitCancelledEvent) => {
    return await this.getSmsData(payload, NotificationType.VISIT_CANCELLED, {
      reservationCode: payload.reservationName,
      visitStartDate: displayDateWithHours(
        payload.visit.visitParts[0]?.startDate
      ),
      visitEndDate: displayDateWithHours(payload.visit.visitParts[0]?.endDate)
    });
  };

  visitPartCancelled = async (payload: VisitPartCancelledEvent) => {
    return await this.getSmsData(
      payload,
      NotificationType.VISIT_PART_CANCELLED,
      {
        reservationCode: payload.reservationName,
        visitPartStartDate: displayDateWithHours(payload.visitPart.startDate),
        visitPartEndDate: displayDateWithHours(payload.visitPart.endDate)
      }
    );
  };
}
