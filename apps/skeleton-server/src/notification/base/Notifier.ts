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

  async informAboutCreatedReservation(_: ReservationCreatedEvent) {}
  async informAboutPaidReservation(_: ReservationPaidEvent) {}
  async informAboutConfirmedReservation(_: ReservationConfirmedEvent) {}
  async informAboutCancelledReservation(_: ReservationCancelledEvent) {}
  async informAboutChangedVisitStatus(_: VisitStatusChangedEvent) {}
  async informAboutChangedVisitData(_: VisitDataChangedEvent) {}
  async informAboutPaidVisit(_: VisitPaidEvent) {}
  async informAboutCancelledVisit(_: VisitCancelledEvent) {}
  async informAboutCancelledVisitPart(_: VisitPartCancelledEvent) {}
}
