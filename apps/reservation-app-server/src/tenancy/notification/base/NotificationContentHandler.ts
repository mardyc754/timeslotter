import { ReservationCancelledEvent } from '../events/reservation-cancelled.event';
import { ReservationConfirmedEvent } from '../events/reservation-confirmed.event';
import { ReservationCreatedEvent } from '../events/reservation-created.event';
import { ReservationPaidEvent } from '../events/reservation-paid.event';
import { VisitCancelledEvent } from '../events/visit-cancelled.event';
import { VisitDataChangedEvent } from '../events/visit-data-changed.event';
import { VisitPaidEvent } from '../events/visit-paid.event';
import { VisitPartCancelledEvent } from '../events/visit-part-cancelled.event';
import { VisitStatusChangedEvent } from '../events/visit-status-changed.event';

type NotificationConfigBase = {
  body: string;
  enabledForClient: boolean;
  enabledForEmployee: boolean;
};

export interface NotificationContentHandler<
  T extends NotificationConfigBase = NotificationConfigBase
> {
  reservationCreated(_: ReservationCreatedEvent): Promise<T | null>;
  reservationPaid(_: ReservationPaidEvent): Promise<T | null>;
  reservationConfirmed(_: ReservationConfirmedEvent): Promise<T | null>;
  reservationCancelled(_: ReservationCancelledEvent): Promise<T | null>;
  visitStatusChanged(_: VisitStatusChangedEvent): Promise<T | null>;
  visitDataChanged(_: VisitDataChangedEvent): Promise<T | null>;
  visitPaid(_: VisitPaidEvent): Promise<T | null>;
  visitCancelled(_: VisitCancelledEvent): Promise<T | null>;
  visitPartCancelled(_: VisitPartCancelledEvent): Promise<T | null>;
}
