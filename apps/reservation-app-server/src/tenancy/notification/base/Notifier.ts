import { Logger } from '@nestjs/common';

import { ReservationCancelledEvent } from '../events/reservation-cancelled.event';
import { ReservationConfirmedEvent } from '../events/reservation-confirmed.event';
import { ReservationCreatedEvent } from '../events/reservation-created.event';
import { ReservationPaidEvent } from '../events/reservation-paid.event';
import { VisitCancelledEvent } from '../events/visit-cancelled.event';
import { VisitDataChangedEvent } from '../events/visit-data-changed.event';
import { VisitPaidEvent } from '../events/visit-paid.event';
import { VisitPartCancelledEvent } from '../events/visit-part-cancelled.event';
import { VisitStatusChangedEvent } from '../events/visit-status-changed.event';

export abstract class Notifier {
  protected logger: Logger;

  constructor(logger: Logger) {
    this.logger = logger;
  }

  async reservationCreated(_: ReservationCreatedEvent) {}
  async reservationPaid(_: ReservationPaidEvent) {}
  async reservationConfirmed(_: ReservationConfirmedEvent) {}
  async reservationCancelled(_: ReservationCancelledEvent) {}
  async visitStatusChanged(_: VisitStatusChangedEvent) {}
  async visitDataChanged(_: VisitDataChangedEvent) {}
  async visitPaid(_: VisitPaidEvent) {}
  async visitCancelled(_: VisitCancelledEvent) {}
  async visitPartCancelled(_: VisitPartCancelledEvent) {}
}
