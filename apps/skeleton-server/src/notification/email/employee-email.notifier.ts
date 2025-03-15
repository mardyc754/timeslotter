import {
  canceledVisitForEmployee,
  canceledVisitPartForEmployee,
  createdReservationForEmployee,
  reservationStatusChangedForEmployee,
  visitDataChangedForEmployee,
  visitStatusChangedForEmployee
} from '@/notification/utils/defaultEmailTemplates';
import { Injectable } from '@nestjs/common';

import { INotifier } from '../common/INotifier';
import { ReservationCancelledEvent } from '../events/reservation-cancelled.event';
import { ReservationConfirmedEvent } from '../events/reservation-confirmed.event';
import { ReservationCreatedEvent } from '../events/reservation-created.event';
import { VisitCancelledEvent } from '../events/visit-cancelled.event';
import { VisitDataChangedEvent } from '../events/visit-data-changed.event';
import { VisitPartCancelledEvent } from '../events/visit-part-cancelled.event';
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
    reservation,
    companyId
  }: ReservationConfirmedEvent) {
    const uniqueEmployees = reservation.visits
      .flatMap((visit) =>
        visit.visitParts.map((visitPart) => visitPart.employee)
      )
      .filter(
        (emp, index, self) =>
          index === self.findIndex((employee) => employee.id === emp.id)
      );

    await Promise.all(
      uniqueEmployees.map(async (employee) => {
        const { subject, emailBody } =
          reservationStatusChangedForEmployee(reservation);

        await this.emailConfigService.sendEmail(
          employee.email,
          subject,
          emailBody,
          companyId
        );
      })
    );
  }

  async informAboutCancelledReservation({
    reservation,
    companyId
  }: ReservationCancelledEvent) {
    const uniqueEmployees = reservation.visits
      .flatMap((visit) =>
        visit.visitParts.map((visitPart) => visitPart.employee)
      )
      .filter(
        (emp, index, self) =>
          index === self.findIndex((employee) => employee.id === emp.id)
      );

    await Promise.all(
      uniqueEmployees.map(async (employee) => {
        const { subject, emailBody } =
          reservationStatusChangedForEmployee(reservation);

        await this.emailConfigService.sendEmail(
          employee.email,
          subject,
          emailBody,
          companyId
        );
      })
    );
  }

  async informAboutChangedVisitStatus({
    visit,
    companyId
  }: VisitStatusChangedEvent) {
    const uniqueEmployees = visit.visitParts
      .map((visitPart) => visitPart.employee)
      .filter(
        (emp, index, self) =>
          index === self.findIndex((employee) => employee.id === emp.id)
      );

    await Promise.all(
      uniqueEmployees.map(async (employee) => {
        const { subject, emailBody } = visitStatusChangedForEmployee(visit);

        await this.emailConfigService.sendEmail(
          employee.email,
          subject,
          emailBody,
          companyId
        );
      })
    );
  }

  async informAboutChangedVisitData({
    oldVisit,
    newVisit,
    companyId
  }: VisitDataChangedEvent) {
    const uniqueEmployees = newVisit.visitParts
      .map((visitPart) => visitPart.employee)
      .filter(
        (emp, index, self) =>
          index === self.findIndex((employee) => employee.id === emp.id)
      );

    await Promise.all(
      uniqueEmployees.map(async (employee) => {
        const { subject, emailBody } = visitDataChangedForEmployee(
          oldVisit,
          newVisit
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

  async informAboutCancelledVisit({ visit, companyId }: VisitCancelledEvent) {
    const uniqueEmployees = visit.visitParts
      .map((visitPart) => visitPart.employee)
      .filter(
        (emp, index, self) =>
          index === self.findIndex((employee) => employee.id === emp.id)
      );

    await Promise.all(
      uniqueEmployees.map(async (employee) => {
        const { subject, emailBody } = canceledVisitForEmployee(visit);

        await this.emailConfigService.sendEmail(
          employee.email,
          subject,
          emailBody,
          companyId
        );
      })
    );
  }

  async informAboutCancelledVisitPart({
    visitPart,
    companyId
  }: VisitPartCancelledEvent) {
    const { subject, emailBody } = canceledVisitPartForEmployee(visitPart);

    await this.emailConfigService.sendEmail(
      visitPart.employee.email,
      subject,
      emailBody,
      companyId
    );
  }
}
