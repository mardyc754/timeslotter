import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';

import { Notifier } from './base/Notifier';
import { reservationEvent, visitEvent, visitPartEvent } from './base/constants';
import { ClientEmailNotifier } from './email/notifiers/client-email.notifier';
import { EmployeeEmailNotifier } from './email/notifiers/employee-email.notifier';
import { ReservationCancelledEvent } from './events/reservation-cancelled.event';
import { ReservationConfirmedEvent } from './events/reservation-confirmed.event';
import { ReservationCreatedEvent } from './events/reservation-created.event';
import { ReservationPaidEvent } from './events/reservation-paid.event';
import { VisitCancelledEvent } from './events/visit-cancelled.event';
import { VisitDataChangedEvent } from './events/visit-data-changed.event';
import { VisitPartCancelledEvent } from './events/visit-part-cancelled.event';
import { VisitStatusChangedEvent } from './events/visit-status-changed.event';
import { ClientSmsNotifier } from './sms/notifiers/client-sms.notifier';
import { EmployeeSmsNotifier } from './sms/notifiers/employee-sms.notifier';

@Injectable()
export class NotificationListener {
  private notificationChannels: Notifier[] = [];

  constructor(
    private clientEmailNotifier: ClientEmailNotifier,
    private employeeEmailNotifier: EmployeeEmailNotifier,
    private clientSmsNotifier: ClientSmsNotifier, // TODO: implement this notifier
    private employeeSmsNotifier: EmployeeSmsNotifier // TODO: implement this notifier
  ) {
    this.notificationChannels = [
      this.clientEmailNotifier,
      this.employeeEmailNotifier,
      this.clientSmsNotifier,
      this.employeeSmsNotifier
    ];
  }

  private async invokeMethodOnNotifiers(
    methodName: keyof Notifier,
    ...args: unknown[]
  ) {
    for (const channel of this.notificationChannels) {
      const callback = channel[methodName];
      if (typeof callback === 'function') {
        (callback as (...args: unknown[]) => void).bind(channel)(...args);
      } else {
        throw new Error(
          `Method ${String(methodName)} does not exist or is not callable.`
        );
      }
    }
  }

  @OnEvent(reservationEvent.created)
  async handleReservationCreatedEvent(payload: ReservationCreatedEvent) {
    await this.invokeMethodOnNotifiers(
      'informAboutCreatedReservation',
      payload
    );
  }

  @OnEvent(reservationEvent.paid)
  async handleReservationPaidEvent(payload: ReservationPaidEvent) {
    await this.invokeMethodOnNotifiers('informAboutPaidReservation', payload);
  }

  @OnEvent(reservationEvent.confirmed)
  async handleReservationConfirmedEvent(payload: ReservationConfirmedEvent) {
    await this.invokeMethodOnNotifiers(
      'informAboutConfirmedReservation',
      payload
    );
  }

  @OnEvent(reservationEvent.cancelled)
  async handleReservationCancelledEvent(payload: ReservationCancelledEvent) {
    await this.invokeMethodOnNotifiers(
      'informAboutCancelledReservation',
      payload
    );
  }

  // TODO: we don't have a handler for this event yet or maybe we don't need it
  @OnEvent(visitEvent.statusChanged)
  async handleVisitStatusChangedEvent(payload: VisitStatusChangedEvent) {
    await this.invokeMethodOnNotifiers(
      'informAboutChangedVisitStatus',
      payload
    );
  }

  @OnEvent(visitEvent.paid)
  async handleVisitPaidEvent(payload: ReservationCreatedEvent) {
    await this.invokeMethodOnNotifiers('informAboutPaidVisit', payload);
  }

  @OnEvent(visitEvent.dataChanged)
  async handleVisitDataChangedEvent(payload: VisitDataChangedEvent) {
    await this.invokeMethodOnNotifiers('informAboutChangedVisitData', payload);
  }

  @OnEvent(visitEvent.cancelled)
  async handleVisitCancelledEvent(payload: VisitCancelledEvent) {
    await this.invokeMethodOnNotifiers('informAboutCancelledVisit', payload);
  }

  @OnEvent(visitPartEvent.cancelled)
  async handleVisitPartCancelledEvent(payload: VisitPartCancelledEvent) {
    await this.invokeMethodOnNotifiers(
      'informAboutCancelledVisitPart',
      payload
    );
  }
}
