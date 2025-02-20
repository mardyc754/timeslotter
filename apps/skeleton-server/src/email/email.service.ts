import { Injectable } from '@nestjs/common';
import type { Client, Employee, Prisma, Reservation } from '@prisma/client';
import { Transporter, createTransport } from 'nodemailer';

import type {
  ReservationWithDetailedVisitParts,
  ReservationWithVisitPartsWithServices,
  VisitPartWithService,
  VisitWithDetailedVisitParts,
  VisitWithDetailedVisitPartsAndServices,
  VisitWithVisitPartsWithEmployeeEmail,
  VisitWithVisitPartsWithServices
} from '@/common/prismaTypes';

import { endOfDay, isAfter } from '@/utils/dateUtils';
import { getVisitStatusDescription } from '@/utils/visitUtils';

@Injectable()
export class EmailService {
  private transporter: Transporter;

  constructor() {
    this.transporter = createTransport({
      host: 'smtp.gmail.com',
      service: 'gmail',
      port: 587, // or 465 for secure
      secure: process.env.EMAIL_SECURE === 'true',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
  }

  public sendEmail(to: string, subject: string, text: string) {
    return this.transporter.sendMail({
      from: `Company name <${process.env.EMAIL_USER}>`, // TODO: change to actual company name
      to,
      subject,
      text
    });
  }

  public informClientAboutCreatedReservation(
    email: Client['email'],
    reservation: Reservation,
    visits: VisitWithDetailedVisitPartsAndServices[]
  ) {
    const { name } = reservation;

    const firstVisitPart = visits[0].visitParts[0];
    const lastVisit = visits[visits.length - 1];
    const lastVisitPart = lastVisit.visitParts[lastVisit.visitParts.length - 1];
    return this.sendEmail(
      email,
      `Reservation with ${name} has been created`,
      `Your reservation with name ${name} has been created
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
    );
  }

  public informEmployeesAboutNewReservation(
    employees: Omit<Employee, 'password'>[],
    visits: VisitWithDetailedVisitParts[]
  ) {
    employees.forEach((employee) => {
      this.sendEmail(
        employee.email,
        'Upcoming visits',
        `You have upcoming visits
          Details:
          <ul>
            ${visits
              .flatMap((visit) => visit.visitParts)
              .filter((visitPart) => visitPart.employeeId === employee.id)
              .map(
                (visitPart) =>
                  `<li>${visitPart.service.name}: ${visitPart.startDate} - ${visitPart.endDate}</li>`
              )}
          </ul>
        `
      );
    });
  }

  public informEmployeeAboutReservationStatusChange(
    email: string,
    reservation: ReservationWithVisitPartsWithServices
  ) {
    return this.sendEmail(
      email,
      'Reservation status change',
      `Following visits changed status:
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
    );
  }

  public informEmployeesAboutReservationStatusChange(
    reservation: ReservationWithDetailedVisitParts
  ) {
    const employeeEmails = new Set(
      reservation.visits.flatMap((visit) =>
        visit.visitParts.map((visitPart) => visitPart.employee.email)
      )
    );

    employeeEmails.forEach((email) => {
      this.informEmployeeAboutReservationStatusChange(email, reservation);
    });
  }

  public informEmployeeAboutUpcomingVisits(
    email: string,
    visits: Prisma.EmployeeGetPayload<{
      include: { visitParts: { include: { service: true } } };
    }>['visitParts']
  ) {
    const now = new Date();

    const todayVisits = visits.filter(
      (visit) =>
        isAfter(visit.startDate, now) && isAfter(endOfDay(now), visit.endDate)
    );

    return this.sendEmail(
      email,
      'Upcoming visits',
      `You have upcoming visits
        Details:
        <ul>
          ${todayVisits.map((visit) => `<li>${visit.service.name} - ${visit.startDate} - ${visit.endDate}</li>`)}
        </ul>
      `
    );
  }

  public informClientAboutReservationStatusChange(
    email: string,
    reservation: ReservationWithVisitPartsWithServices
  ) {
    return this.sendEmail(
      email,
      'Reservation status change',
      `Your reservation with name ${reservation.name} has changed status to ${getVisitStatusDescription(reservation.visits.flatMap((visit) => visit.visitParts))}`
    );
  }

  public informClientAboutVisitStatusChange(
    email: string,
    visit: VisitWithVisitPartsWithServices
  ) {
    const { id, visitParts } = visit;
    return this.sendEmail(
      email,
      'Visit status change',
      `Your visit with id ${id} from ${visit.visitParts[0].startDate} has changed status to ${getVisitStatusDescription(visitParts)}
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
    );
  }

  public informClientAboutVisitDataChange(
    email: string,
    oldVisit: VisitWithVisitPartsWithServices,
    newVisit: VisitWithVisitPartsWithServices
  ) {
    const { id, visitParts } = newVisit;
    return this.sendEmail(
      email,
      'Visit data change',
      `Your visit with id ${id} from ${newVisit.visitParts[0].startDate} has changed data.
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
    );
  }

  public informEmployeeAboutVisitDataChange(
    email: string,
    oldVisit: VisitWithVisitPartsWithEmployeeEmail,
    newVisit: VisitWithVisitPartsWithEmployeeEmail
  ) {
    const startDate = newVisit.visitParts[0].startDate;

    return this.sendEmail(
      email,
      'Visit data change',
      `Following visits from ${startDate} have data changed:
      <ul>
      ${oldVisit.visitParts
        .filter((visitPart) => visitPart.employee.email === email)
        .map(
          (visitPart) =>
            `<li>${visitPart.id}: ${visitPart.service.name} ${visitPart.startDate} - ${visitPart.endDate}</li>`
        )
        .join('')}
      </ul>
      New data:
      <ul>
        ${newVisit.visitParts
          .filter((visitPart) => visitPart.employee.email === email)
          .map(
            (visitPart) =>
              `<li>${visitPart.id}: ${visitPart.service.name} ${visitPart.startDate} - ${visitPart.endDate}</li>`
          )
          .join('')}
      </ul>
    `
    );
  }

  public informEmployeesAboutVisitDataChange(
    oldVisit: VisitWithVisitPartsWithEmployeeEmail,
    newVisit: VisitWithVisitPartsWithEmployeeEmail
  ) {
    const employeeEmails = new Set(
      newVisit.visitParts.map((visitPart) => visitPart.employee.email)
    );

    employeeEmails.forEach((email) => {
      this.informEmployeeAboutVisitDataChange(email, oldVisit, newVisit);
    });
  }

  public informEmployeeAboutVisitStatusChange(
    email: string,
    visit: VisitWithVisitPartsWithEmployeeEmail
  ) {
    const startDate = visit.visitParts[0].startDate;

    return this.sendEmail(
      email,
      'Visit status change',
      `Following visits from ${startDate} have changed status:
      <ul>
        ${visit.visitParts
          .filter((visitPart) => visitPart.employee.email === email)
          .map(
            (visitPart) =>
              `<li>${visitPart.id}: ${visitPart.service.name} ${visitPart.startDate} - ${visitPart.endDate}</li>`
          )
          .join('')}
      </ul>
    `
    );
  }

  public informEmployeesAboutVisitStatusChange(
    visit: VisitWithVisitPartsWithEmployeeEmail
  ) {
    const employeeEmails = new Set(
      visit.visitParts.map((visitPart) => visitPart.employee.email)
    );

    employeeEmails.forEach((email) => {
      this.informEmployeeAboutVisitStatusChange(email, visit);
    });
  }

  public informClientAboutCanceledReservation(
    email: string,
    reservationData: ReservationWithVisitPartsWithServices
  ) {
    return this.sendEmail(
      email,
      'Reservation canceled',
      `Your reservation with name ${reservationData.name} has been canceled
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
    );
  }

  public informClientAboutCanceledVisitPart(
    email: string,
    visitPart: VisitPartWithService
  ) {
    return this.sendEmail(
      email,
      'Visit part canceled',
      `Your visit part with id ${visitPart.id} has been canceled
      Service: ${visitPart.service.name}
      Start: ${visitPart.startDate}
      End: ${visitPart.endDate}
      `
    );
  }

  public informEmployeeAboutCanceledVisitPart(
    email: string,
    visitPart: VisitPartWithService
  ) {
    return this.sendEmail(
      email,
      'Visit part canceled',
      `Visit part with id ${visitPart.id} has been canceled
      Service: ${visitPart.service.name}
      Start: ${visitPart.startDate}
      End: ${visitPart.endDate}
      `
    );
  }
}
