import { ReservationCancelledEvent } from '@/notification/events/reservation-cancelled.event';
import { ReservationConfirmedEvent } from '@/notification/events/reservation-confirmed.event';
import { ReservationCreatedEvent } from '@/notification/events/reservation-created.event';
import { VisitDataChangedEvent } from '@/notification/events/visit-data-changed.event';
import { VisitStatusChangedEvent } from '@/notification/events/visit-status-changed.event';

import { getVisitStatusDescription } from '@/utils/visitUtils';

export const reservationCreated = async (payload: ReservationCreatedEvent) => {
  return `The reservation was created successfully. Code: ${payload.reservationName}`;
};

export const reservationConfirmed = async (
  payload: ReservationConfirmedEvent
) => {
  return `The reservation with code ${payload.reservation.name} was confirmed successfully.`;
};

export const reservationCancelled = async (
  payload: ReservationCancelledEvent
) => {
  return `The reservation with code ${payload.reservation.name} was cancelled successfully.`;
};

export const visitStatusChanged = async (payload: VisitStatusChangedEvent) => {
  return `The status of the visit from ${payload.visit.visitParts[0].startDate} was changed to ${getVisitStatusDescription(payload.visit.visitParts)}.`;
};

export const visitDataChanged = async (payload: VisitDataChangedEvent) => {
  return `The data of the visit from ${payload.oldVisit.visitParts[0].startDate} was changed.`;
};

export const visitCancelled = async (payload: VisitDataChangedEvent) => {
  return `The visit from ${payload.oldVisit.visitParts[0].startDate} was cancelled.`;
};

export const visitPartCancelled = async (payload: VisitDataChangedEvent) => {
  return `The visit part from ${payload.oldVisit.visitParts[0].startDate} was cancelled.`;
};
