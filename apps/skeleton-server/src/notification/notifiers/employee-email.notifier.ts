import {
  canceledVisitPartForEmployee,
  createdReservationForEmployee,
  reservationStatusChangedForEmployee,
  visitDataChangedForEmployee,
  visitStatusChangedForEmployee
} from '@/email/defaultEmailTemplates';
import type { createTransport } from 'nodemailer';

import { CompanyWithEmailServerConfig } from '@/common/prismaTypes';

import { ReservationCancelledEvent } from '../events/reservation-cancelled.event';
import { ReservationConfirmedEvent } from '../events/reservation-confirmed.event';
import { ReservationCreatedEvent } from '../events/reservation-created.event';
import { VisitCancelledEvent } from '../events/visit-cancelled.event';
import { VisitDataChangedEvent } from '../events/visit-data-changed.event';
import { VisitStatusChangedEvent } from '../events/visit-status-changed.event';
import { EmailNotifier } from './email.notifier';

export class EmployeeEmailNotifier extends EmailNotifier {
  constructor(
    transporter: ReturnType<typeof createTransport>,
    companyData: CompanyWithEmailServerConfig
  ) {
    super(transporter, companyData);
  }

  informAboutCreatedReservation({
    visits,
    employees
  }: ReservationCreatedEvent) {
    employees.forEach(async (employee) => {
      const employeeVisits = visits.filter(
        (visit) =>
          visit.visitParts.find(
            (visitPart) => visitPart.employeeId === employee.id
          ) !== undefined
      );

      const { subject, emailBody } = createdReservationForEmployee(
        'aaaa', // TODO: change this
        employeeVisits
      );

      await this.sendEmail(employee.email, subject, emailBody);
    });
  }

  informAboutConfirmedReservation({
    email,
    reservation
  }: ReservationConfirmedEvent) {
    const { subject, emailBody } =
      reservationStatusChangedForEmployee(reservation);

    this.sendEmail(email, subject, emailBody);
  }

  informAboutCancelledReservation({
    email,
    reservation
  }: ReservationCancelledEvent) {
    const { subject, emailBody } =
      reservationStatusChangedForEmployee(reservation);

    this.sendEmail(email, subject, emailBody);
  }

  informAboutChangedVisitStatus({ email, visit }: VisitStatusChangedEvent) {
    const { subject, emailBody } = visitStatusChangedForEmployee(visit);

    this.sendEmail(email, subject, emailBody);
  }

  informAboutChangedVisitData({
    email,
    oldVisit,
    newVisit
  }: VisitDataChangedEvent) {
    const { subject, emailBody } = visitDataChangedForEmployee(
      oldVisit,
      newVisit
    );

    this.sendEmail(email, subject, emailBody);
  }

  informAboutCancelledVisit({ email, visitPart }: VisitCancelledEvent) {
    const { subject, emailBody } = canceledVisitPartForEmployee(visitPart);

    this.sendEmail(email, subject, emailBody);
  }

  informAboutCancelledVisitPart({ email, visitPart }: VisitCancelledEvent) {
    const { subject, emailBody } = canceledVisitPartForEmployee(visitPart);

    this.sendEmail(email, subject, emailBody);
  }
}
