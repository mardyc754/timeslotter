import { ReservationCancelledEvent } from '@/tenancy/notification/events/reservation-cancelled.event';
import { ReservationConfirmedEvent } from '@/tenancy/notification/events/reservation-confirmed.event';
import { ReservationCreatedEvent } from '@/tenancy/notification/events/reservation-created.event';
import { VisitDataChangedEvent } from '@/tenancy/notification/events/visit-data-changed.event';
import { VisitStatusChangedEvent } from '@/tenancy/notification/events/visit-status-changed.event';

import { getVisitStatusDescription } from '@/utils/visitUtils';

export const reservationCreated = (payload: ReservationCreatedEvent) => {
  return `The reservation was created successfully. Code: ${payload.reservationName}`;
};

export const reservationConfirmed = (payload: ReservationConfirmedEvent) => {
  return `The reservation with code ${payload.reservation.name} was confirmed successfully.`;
};

export const reservationCancelled = (payload: ReservationCancelledEvent) => {
  return `The reservation with code ${payload.reservation.name} was cancelled successfully.`;
};

export const visitStatusChanged = (payload: VisitStatusChangedEvent) => {
  return `The status of the visit from ${payload.visit.visitParts[0]?.startDate} was changed to ${getVisitStatusDescription(payload.visit.visitParts)}.`;
};

export const visitDataChanged = (payload: VisitDataChangedEvent) => {
  return `The data of the visit from ${payload.oldVisit.visitParts[0]?.startDate} was changed.`;
};

export const visitCancelled = (payload: VisitDataChangedEvent) => {
  return `The visit from ${payload.oldVisit.visitParts[0]?.startDate} was cancelled.`;
};

export const visitPartCancelled = (payload: VisitDataChangedEvent) => {
  return `The visit part from ${payload.oldVisit.visitParts[0]?.startDate} was cancelled.`;
};
