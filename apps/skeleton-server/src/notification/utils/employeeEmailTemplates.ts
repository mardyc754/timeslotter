import { Reservation } from '@prisma/client';

import {
  ReservationWithVisitPartsWithServices,
  VisitPartWithService,
  VisitWithDetailedVisitPartsAndServices,
  VisitWithReservationAndVisitParts,
  VisitWithVisitPartsWithServices
} from '@/common/prismaTypes';

export const createdReservationForEmployee = (
  reservationName: Reservation['name'],
  visits: VisitWithDetailedVisitPartsAndServices[]
) => {
  return {
    subject: 'Upcoming visits',
    emailBody: `You have upcoming visits
          Details:
          <ul>
            ${visits.map((visit) =>
              visit.visitParts.map(
                (visitPart) =>
                  `<li>${visitPart.service.name}: ${visitPart.startDate} - ${visitPart.endDate}</li>`
              )
            )}
          </ul>
        `
  };
};

export const reservationStatusChangedForEmployee = (
  reservation: ReservationWithVisitPartsWithServices
) => {
  return {
    subject: 'Reservation status change',
    emailBody: `Following visits changed status:
    <ul>
      ${reservation.visits
        .flatMap((visit) =>
          visit.visitParts.map(
            (visitPart) =>
              `<li>${visitPart.service.name}: ${visitPart.startDate} - ${visitPart.endDate} - status changed to ${visitPart.status}</li>`
          )
        )
        .join('')}
    </ul>
    From client: ${reservation.bookerFirstName} ${reservation.bookerLastName}
    `
  };
};

export const visitStatusChangedForEmployee = (
  visit: VisitWithVisitPartsWithServices
) => {
  const startDate = visit.visitParts[0].startDate;

  return {
    subject: 'Visit status change',
    emailBody: `Following visits from ${startDate} have changed status:
    <ul>
      ${visit.visitParts
        .map(
          (visitPart) =>
            `<li>${visitPart.id}: ${visitPart.service.name} ${visitPart.startDate} - ${visitPart.endDate}</li>`
        )
        .join('')}
    </ul>`
  };
};

export const visitDataChangedForEmployee = (
  oldVisit: VisitWithVisitPartsWithServices,
  newVisit: VisitWithVisitPartsWithServices
) => {
  const startDate = newVisit.visitParts[0].startDate;

  return {
    subject: 'Visit data change',
    emailBody: `Following visits from ${startDate} have data changed:
          <ul>
          ${oldVisit.visitParts
            .map(
              (visitPart) =>
                `<li>${visitPart.id}: ${visitPart.service.name} ${visitPart.startDate} - ${visitPart.endDate}</li>`
            )
            .join('')}
          </ul>
          New data:
          <ul>
            ${newVisit.visitParts
              .map(
                (visitPart) =>
                  `<li>${visitPart.id}: ${visitPart.service.name} ${visitPart.startDate} - ${visitPart.endDate}</li>`
              )
              .join('')}
          </ul>
        `
  };
};

export const canceledVisitForEmployee = (
  visit: VisitWithReservationAndVisitParts
) => {
  return {
    subject: 'Visit canceled',
    emailBody: `Visit with id ${visit.id} has been canceled
    Start: ${visit.visitParts[0].startDate}
    End: ${visit.visitParts[visit.visitParts.length - 1].endDate}
    `
  };
};

export const canceledVisitPartForEmployee = (
  visitPart: VisitPartWithService
) => {
  return {
    subject: 'Visit part canceled',
    emailBody: `Visit part with id ${visitPart.id} has been canceled
    Service: ${visitPart.service.name}
    Start: ${visitPart.startDate}
    End: ${visitPart.endDate}
    `
  };
};
