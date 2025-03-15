import { Reservation } from '@prisma/client';

import {
  ReservationWithVisitPartsWithServices,
  VisitPartWithService,
  VisitWithDetailedVisitPartsAndServices,
  VisitWithReservationAndVisitParts,
  VisitWithVisitPartsWithServices
} from '@/common/prismaTypes';

import { getVisitStatusDescription } from '@/utils/visitUtils';

export const createdReservationForClient = (
  reservationName: Reservation['name'],
  visits: VisitWithDetailedVisitPartsAndServices[]
) => {
  const firstVisitPart = visits[0].visitParts[0];
  const lastVisit = visits[visits.length - 1];
  const lastVisitPart = lastVisit.visitParts[lastVisit.visitParts.length - 1];

  return {
    subject: `Reservation with the name ${reservationName} has been created`,
    emailBody: `Your reservation with name ${reservationName} has been created
Details:
Start: ${firstVisitPart.startDate}
End: ${lastVisitPart?.endDate}

Details:
<ul>
  ${visits
    .map((visit) =>
      visit.visitParts.map(
        (visitPart) =>
          `<li>${visitPart.service.name}: ${visitPart.startDate} - ${visitPart.endDate}, ${visitPart.employee.firstName} ${visitPart.employee.lastName}</li>`
      )
    )
    .join('')}
Thank you for using our service.`
  };
};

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

export const reservationStatusChangedForClient = (
  reservation: ReservationWithVisitPartsWithServices
) => {
  return {
    subject: 'Reservation status change',
    emailBody: `Your reservation with name ${reservation.name} has changed status to ${getVisitStatusDescription(reservation.visits.flatMap((visit) => visit.visitParts))}`
  };
};

export const visitStatusChangedForClient = (
  visit: VisitWithVisitPartsWithServices
) => {
  const { id, visitParts } = visit;

  return {
    subject: 'Visit status change',
    emailBody: `Your visit with id ${id} from ${visit.visitParts[0].startDate} has changed status to ${getVisitStatusDescription(visitParts)}
      Affected services:
      <ul>
        ${visitParts
          .map(
            (visitPart) =>
              `<li>${visitPart.service.name} ${visitPart.startDate} - ${visitPart.endDate}</li>`
          )
          .join('')}
      </ul>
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

export const visitDataChangedForClient = (
  oldVisit: VisitWithVisitPartsWithServices,
  newVisit: VisitWithVisitPartsWithServices
) => {
  const { id, visitParts } = newVisit;

  return {
    subject: 'Visit data change',
    emailBody: `Your visit with id ${id} from ${newVisit.visitParts[0].startDate} has changed data.
        Old visit data:
        <ul>
          ${oldVisit.visitParts
            .map(
              (visitPart) =>
                `<li>${visitPart.service.name} ${visitPart.startDate} - ${visitPart.endDate}</li>`
            )
            .join('')}
        </ul>
        
        New visit data:
        <ul>
          ${visitParts
            .map(
              (visitPart) =>
                `<li>${visitPart.service.name} ${visitPart.startDate} - ${visitPart.endDate}</li>`
            )
            .join('')}
        </ul>
        `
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

export const canceledVisitPartForClient = (visitPart: VisitPartWithService) => {
  return {
    subject: 'Visit part canceled',
    emailBody: `Your visit part with id ${visitPart.id} has been canceled
    Service: ${visitPart.service.name}
    Start: ${visitPart.startDate}
    End: ${visitPart.endDate}
    `
  };
};

export const canceledVisitForClient = (
  visit: VisitWithReservationAndVisitParts
) => {
  return {
    subject: 'Visit canceled',
    emailBody: `Your visit with id ${visit.id} has been canceled
    Start: ${visit.visitParts[0].startDate}
    End: ${visit.visitParts[visit.visitParts.length - 1].endDate}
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

export const canceledReservationForClient = (
  reservationData: ReservationWithVisitPartsWithServices
) => {
  return {
    subject: 'Reservation canceled',
    emailBody: `Your reservation with name ${reservationData.name} has been canceled
  Canceled visits:
  <ul>
    ${reservationData.visits
      .flatMap((visit) =>
        visit.visitParts.map(
          (visitPart) =>
            `<li>${visitPart.id}: ${visitPart.service.name} ${visitPart.startDate} - ${visitPart.endDate}</li>`
        )
      )
      .join('')}
  </ul>`
  };
};
