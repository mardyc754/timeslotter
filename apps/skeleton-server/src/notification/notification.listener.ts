import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';

import { ClientEmailNotifier } from './ClientEmailNotifier';
import { EmailNotificationChannel } from './EmailNotificationChannel';
import { EmployeeEmailNotifier } from './EmployeeEmailNotifier';
import { NotificationChannel } from './NotificationChannel';
import { ReservationCancelledEvent } from './events/reservation-cancelled.event';
import { ReservationConfirmedEvent } from './events/reservation-confirmed.event';
import { ReservationCreatedEvent } from './events/reservation-created.event';
import { VisitCancelledEvent } from './events/visit-cancelled.event';
import { VisitDataChangedEvent } from './events/visit-data-changed.event';
import { VisitPartCancelledEvent } from './events/visit-part-cancelled.event';
import { VisitStatusChangedEvent } from './events/visit-status-changed.event';

@Injectable()
export class NotificationListener {
  private notificationChannels: NotificationChannel[] = [];

  constructor() {
    this.notificationChannels = [
      new EmailNotificationChannel(
        [ClientEmailNotifier, EmployeeEmailNotifier],
        {
          emailServerConfig: {
            host: process.env.EMAIL_HOST as string,
            port: 587,
            secure: process.env.EMAIL_SECURE === 'true',
            authUser: process.env.EMAIL_USER!,
            authPassword: process.env.EMAIL_PASS!,
            id: 1,
            companyId: 1
          },
          name: 'Company name',
          email: 'test@example.com',
          id: 1,
          phone: '123456789'
        }
      )
    ];
  }

  private async invokeMethodOnNotificationManagers(
    methodName: keyof NotificationChannel,
    ...args: unknown[]
  ) {
    for (const manager of this.notificationChannels) {
      const callback = manager[methodName];
      if (typeof callback === 'function') {
        (callback as (...args: unknown[]) => void)(...args);
      } else {
        throw new Error(
          `Method ${String(methodName)} does not exist or is not callable.`
        );
      }
    }
  }

  @OnEvent('reservation.created')
  async handleReservationCreatedEvent(payload: ReservationCreatedEvent) {
    await this.invokeMethodOnNotificationManagers(
      'informAboutCreatedReservation',
      payload.email,
      payload.reservationName,
      payload.visits
    );
  }

  @OnEvent('reservation.confirmed')
  async handleReservationConfirmedEvent(payload: ReservationConfirmedEvent) {
    await this.invokeMethodOnNotificationManagers(
      'informAboutConfirmedReservation',
      payload.email,
      payload.reservation
    );
  }

  @OnEvent('reservation.cancelled')
  async handleReservationCancelledEvent(payload: ReservationCancelledEvent) {
    await this.invokeMethodOnNotificationManagers(
      'informAboutCancelledReservation',
      payload.email,
      payload.reservation
    );
  }

  @OnEvent('visit.status.changed')
  async handleVisitStatusChangedEvent(payload: VisitStatusChangedEvent) {
    await this.invokeMethodOnNotificationManagers(
      'informAboutChangedVisitStatus',
      payload.email,
      payload.visit
    );
  }

  @OnEvent('visit.data.changed')
  async handleVisitDataChangedEvent(payload: VisitDataChangedEvent) {
    await this.invokeMethodOnNotificationManagers(
      'informAboutChangedVisitData',
      payload.email,
      payload.oldVisit,
      payload.newVisit
    );
  }

  @OnEvent('visit.cancelled')
  async handleVisitCancelledEvent(payload: VisitCancelledEvent) {
    await this.invokeMethodOnNotificationManagers(
      'informAboutCancelledVisit',
      payload.email,
      payload.visitPart
    );
  }

  @OnEvent('visitPart.cancelled')
  async handleVisitPartCancelledEvent(payload: VisitPartCancelledEvent) {
    await this.invokeMethodOnNotificationManagers(
      'informAboutCancelledVisitPart',
      payload.email,
      payload.visitPart
    );
  }
}
