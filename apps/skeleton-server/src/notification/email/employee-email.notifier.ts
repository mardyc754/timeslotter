import {
  canceledVisitPartForEmployee,
  createdReservationForEmployee,
  reservationStatusChangedForEmployee,
  visitDataChangedForEmployee,
  visitStatusChangedForEmployee
} from '@/email/defaultEmailTemplates';
import { Injectable } from '@nestjs/common';

import { INotifier } from '../common/INotifier';
import { ReservationCancelledEvent } from '../events/reservation-cancelled.event';
import { ReservationConfirmedEvent } from '../events/reservation-confirmed.event';
import { ReservationCreatedEvent } from '../events/reservation-created.event';
import { VisitCancelledEvent } from '../events/visit-cancelled.event';
import { VisitDataChangedEvent } from '../events/visit-data-changed.event';
import { VisitStatusChangedEvent } from '../events/visit-status-changed.event';
import { EmailConfigService } from './email-config.service';

@Injectable()
export class EmployeeEmailNotifier implements INotifier {
  constructor(private emailConfigService: EmailConfigService) {}

  async informAboutCreatedReservation({
    visits,
    employees,
    reservationName,
    companyId
  }: ReservationCreatedEvent) {
    await Promise.all(
      employees.map(async (employee) => {
        const employeeVisits = visits.filter(
          (visit) =>
            visit.visitParts.find(
              (visitPart) => visitPart.employeeId === employee.id
            ) !== undefined
        );

        const { subject, emailBody } = createdReservationForEmployee(
          reservationName,
          employeeVisits
        );

        await this.emailConfigService.sendEmail(
          employee.email,
          subject,
          emailBody,
          companyId
        );
      })
    );
  }

  async informAboutConfirmedReservation({
    email,
    reservation,
    companyId
  }: ReservationConfirmedEvent) {
    const { subject, emailBody } =
      reservationStatusChangedForEmployee(reservation);

    await this.emailConfigService.sendEmail(
      email,
      subject,
      emailBody,
      companyId
    );
  }

  async informAboutCancelledReservation({
    email,
    reservation,
    companyId
  }: ReservationCancelledEvent) {
    const { subject, emailBody } =
      reservationStatusChangedForEmployee(reservation);

    await this.emailConfigService.sendEmail(
      email,
      subject,
      emailBody,
      companyId
    );
  }

  async informAboutChangedVisitStatus({
    email,
    visit,
    companyId
  }: VisitStatusChangedEvent) {
    const { subject, emailBody } = visitStatusChangedForEmployee(visit);

    await this.emailConfigService.sendEmail(
      email,
      subject,
      emailBody,
      companyId
    );
  }

  async informAboutChangedVisitData({
    email,
    oldVisit,
    newVisit,
    companyId
  }: VisitDataChangedEvent) {
    const { subject, emailBody } = visitDataChangedForEmployee(
      oldVisit,
      newVisit
    );

    await this.emailConfigService.sendEmail(
      email,
      subject,
      emailBody,
      companyId
    );
  }

  async informAboutCancelledVisit({
    email,
    visitPart,
    companyId
  }: VisitCancelledEvent) {
    const { subject, emailBody } = canceledVisitPartForEmployee(visitPart);

    await this.emailConfigService.sendEmail(
      email,
      subject,
      emailBody,
      companyId
    );
  }

  async informAboutCancelledVisitPart({
    email,
    visitPart,
    companyId
  }: VisitCancelledEvent) {
    const { subject, emailBody } = canceledVisitPartForEmployee(visitPart);

    await this.emailConfigService.sendEmail(
      email,
      subject,
      emailBody,
      companyId
    );
  }
}
