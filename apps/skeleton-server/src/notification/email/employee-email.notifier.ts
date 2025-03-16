import {
  canceledVisitForEmployee,
  canceledVisitPartForEmployee,
  createdReservationForEmployee,
  reservationStatusChangedForEmployee,
  visitDataChangedForEmployee,
  visitStatusChangedForEmployee
} from '@/notification/utils/employeeEmailTemplates';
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
import { EmailNotificationService } from './email-notification.service';

@Injectable()
export class EmployeeEmailNotifier implements INotifier {
  constructor(
    private emailConfigService: EmailConfigService,
    private emailNotificationService: EmailNotificationService
  ) {}

  async informAboutCreatedReservation(payload: ReservationCreatedEvent) {
    const { visits, employees, reservationName, companyId } = payload;

    await Promise.all(
      employees.map(async (employee) => {
        const employeeVisits = visits.filter(
          (visit) =>
            visit.visitParts.find(
              (visitPart) => visitPart.employeeId === employee.id
            ) !== undefined
        );

        const { subject, emailBody } =
          (await this.emailNotificationService.reservationCreated(payload)) ??
          createdReservationForEmployee(reservationName, employeeVisits);

        await this.emailConfigService.sendEmail(
          employee.email,
          subject,
          emailBody,
          companyId
        );
      })
    );
  }

  async informAboutConfirmedReservation(payload: ReservationConfirmedEvent) {
    const { reservation, companyId } = payload;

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
          (await this.emailNotificationService.reservationConfirmed(payload)) ??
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

  async informAboutCancelledReservation(payload: ReservationCancelledEvent) {
    const { reservation, companyId } = payload;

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
          (await this.emailNotificationService.reservationCancelled(payload)) ??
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

  async informAboutChangedVisitStatus(payload: VisitStatusChangedEvent) {
    const { visit, companyId } = payload;

    const uniqueEmployees = visit.visitParts
      .map((visitPart) => visitPart.employee)
      .filter(
        (emp, index, self) =>
          index === self.findIndex((employee) => employee.id === emp.id)
      );

    await Promise.all(
      uniqueEmployees.map(async (employee) => {
        const { subject, emailBody } =
          (await this.emailNotificationService.visitStatusChanged(payload)) ??
          visitStatusChangedForEmployee(visit);

        await this.emailConfigService.sendEmail(
          employee.email,
          subject,
          emailBody,
          companyId
        );
      })
    );
  }

  async informAboutChangedVisitData(payload: VisitDataChangedEvent) {
    const { oldVisit, newVisit, companyId } = payload;
    const uniqueEmployees = newVisit.visitParts
      .map((visitPart) => visitPart.employee)
      .filter(
        (emp, index, self) =>
          index === self.findIndex((employee) => employee.id === emp.id)
      );

    await Promise.all(
      uniqueEmployees.map(async (employee) => {
        const { subject, emailBody } =
          (await this.emailNotificationService.visitDataChanged(payload)) ??
          visitDataChangedForEmployee(oldVisit, newVisit);

        await this.emailConfigService.sendEmail(
          employee.email,
          subject,
          emailBody,
          companyId
        );
      })
    );
  }

  async informAboutCancelledVisit(payload: VisitCancelledEvent) {
    const { visit, companyId } = payload;

    const uniqueEmployees = visit.visitParts
      .map((visitPart) => visitPart.employee)
      .filter(
        (emp, index, self) =>
          index === self.findIndex((employee) => employee.id === emp.id)
      );

    await Promise.all(
      uniqueEmployees.map(async (employee) => {
        const { subject, emailBody } =
          (await this.emailNotificationService.visitCancelled(payload)) ??
          canceledVisitForEmployee(visit);

        await this.emailConfigService.sendEmail(
          employee.email,
          subject,
          emailBody,
          companyId
        );
      })
    );
  }

  async informAboutCancelledVisitPart(payload: VisitPartCancelledEvent) {
    const { visitPart, companyId } = payload;

    const { subject, emailBody } =
      (await this.emailNotificationService.visitPartCancelled(payload)) ??
      canceledVisitPartForEmployee(visitPart);

    await this.emailConfigService.sendEmail(
      visitPart.employee.email,
      subject,
      emailBody,
      companyId
    );
  }
}
