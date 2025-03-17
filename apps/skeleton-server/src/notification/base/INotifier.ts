import { ReservationCancelledEvent } from '../events/reservation-cancelled.event';
import { ReservationConfirmedEvent } from '../events/reservation-confirmed.event';
import { ReservationCreatedEvent } from '../events/reservation-created.event';
import { VisitCancelledEvent } from '../events/visit-cancelled.event';
import { VisitDataChangedEvent } from '../events/visit-data-changed.event';
import { VisitPartCancelledEvent } from '../events/visit-part-cancelled.event';
import { VisitStatusChangedEvent } from '../events/visit-status-changed.event';

export interface INotifier {
  informAboutCreatedReservation(_: ReservationCreatedEvent): Promise<void>;
  informAboutConfirmedReservation(_: ReservationConfirmedEvent): Promise<void>;
  informAboutCancelledReservation(_: ReservationCancelledEvent): Promise<void>;
  informAboutChangedVisitStatus(_: VisitStatusChangedEvent): Promise<void>;
  informAboutChangedVisitData(_: VisitDataChangedEvent): Promise<void>;
  informAboutCancelledVisit(_: VisitCancelledEvent): Promise<void>;
  informAboutCancelledVisitPart(_: VisitPartCancelledEvent): Promise<void>;
}
