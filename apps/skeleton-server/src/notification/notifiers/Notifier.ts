import { NotImplementedException } from '@nestjs/common';

import { ReservationCancelledEvent } from '../events/reservation-cancelled.event';
import { ReservationConfirmedEvent } from '../events/reservation-confirmed.event';
import { ReservationCreatedEvent } from '../events/reservation-created.event';
import { VisitCancelledEvent } from '../events/visit-cancelled.event';
import { VisitDataChangedEvent } from '../events/visit-data-changed.event';
import { VisitPartCancelledEvent } from '../events/visit-part-cancelled.event';
import { VisitStatusChangedEvent } from '../events/visit-status-changed.event';

export abstract class Notifier {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  informAboutCreatedReservation(_: ReservationCreatedEvent) {
    throw new NotImplementedException(
      'informAboutCreatedReservation method not implemented'
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  informAboutConfirmedReservation(_: ReservationConfirmedEvent) {
    throw new NotImplementedException(
      'informAboutConfirmedReservation method not implemented'
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  informAboutCancelledReservation(_: ReservationCancelledEvent) {
    throw new NotImplementedException(
      'informAboutCancelledReservation method not implemented'
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  informAboutChangedVisitStatus(_: VisitStatusChangedEvent) {
    throw new NotImplementedException(
      'informAboutChangedVisitStatus method not implemented'
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  informAboutChangedVisitData(_: VisitDataChangedEvent) {
    throw new NotImplementedException(
      'informAboutChangedVisitData method not implemented'
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  informAboutCancelledVisit(_: VisitCancelledEvent) {
    throw new NotImplementedException(
      'informAboutCancelledVisit method not implemented'
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  informAboutCancelledVisitPart(_: VisitPartCancelledEvent) {
    throw new NotImplementedException(
      'informAboutCancelledVisitPart method not implemented'
    );
  }
}
