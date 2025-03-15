import { InternalServerErrorException } from '@nestjs/common';

import { ReservationCancelledEvent } from '../events/reservation-cancelled.event';
import { ReservationConfirmedEvent } from '../events/reservation-confirmed.event';
import { ReservationCreatedEvent } from '../events/reservation-created.event';
import { VisitCancelledEvent } from '../events/visit-cancelled.event';
import { VisitDataChangedEvent } from '../events/visit-data-changed.event';
import { VisitPartCancelledEvent } from '../events/visit-part-cancelled.event';
import { VisitStatusChangedEvent } from '../events/visit-status-changed.event';
import { Notifier } from '../notifiers/Notifier';

export class NotificationChannel {
  protected notifiers: Notifier[] = [];

  protected invokeMethodOnNotifiers(
    methodName: keyof Notifier,
    ...args: unknown[]
  ) {
    for (const notifier of this.notifiers) {
      const callback = notifier[methodName];
      if (typeof callback === 'function') {
        (callback as (...args: unknown[]) => void).bind(notifier)(...args);
      } else {
        throw new InternalServerErrorException(
          `Method ${String(methodName)} does not exist or is not callable.`
        );
      }
    }
  }

  informAboutCreatedReservation(payload: ReservationCreatedEvent) {
    this.invokeMethodOnNotifiers('informAboutCreatedReservation', payload);
  }

  informAboutConfirmedReservation(payload: ReservationConfirmedEvent) {
    this.invokeMethodOnNotifiers('informAboutConfirmedReservation', payload);
  }

  informAboutCancelledReservation(payload: ReservationCancelledEvent) {
    this.invokeMethodOnNotifiers('informAboutCancelledReservation', payload);
  }

  informAboutChangedVisitStatus(payload: VisitStatusChangedEvent) {
    this.invokeMethodOnNotifiers('informAboutChangedVisitStatus', payload);
  }

  informAboutChangedVisitData(payload: VisitDataChangedEvent) {
    this.invokeMethodOnNotifiers('informAboutChangedVisitData', payload);
  }

  informAboutCancelledVisit(payload: VisitCancelledEvent) {
    this.invokeMethodOnNotifiers('informAboutCancelledVisit', payload);
  }

  informAboutCancelledVisitPart(payload: VisitPartCancelledEvent) {
    this.invokeMethodOnNotifiers('informAboutCancelledVisitPart', payload);
  }
}
