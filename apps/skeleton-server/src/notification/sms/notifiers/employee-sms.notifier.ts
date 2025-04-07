import { NotificationEvent } from '@/notification/events/notification.event';
import { Injectable, Logger } from '@nestjs/common';

import {
  getUniqueEmployeesFromReservation,
  getUniqueEmployeesFromVisit
} from '../../common/utils';
import { ReservationCancelledEvent } from '../../events/reservation-cancelled.event';
import { ReservationConfirmedEvent } from '../../events/reservation-confirmed.event';
import { ReservationCreatedEvent } from '../../events/reservation-created.event';
import { VisitCancelledEvent } from '../../events/visit-cancelled.event';
import { VisitDataChangedEvent } from '../../events/visit-data-changed.event';
import { VisitPartCancelledEvent } from '../../events/visit-part-cancelled.event';
import { VisitStatusChangedEvent } from '../../events/visit-status-changed.event';
import { SmsConfigService } from '../sms-config.service';
import { SmsNotificationService } from '../sms-notification.service';
import { SmsNotifier } from './sms.notifier';
import { EmailNotificationData, EmailPayloadSendData } from './types';

@Injectable()
export class EmployeeSmsNotifier extends SmsNotifier {
  constructor(
    private emailConfigService: SmsConfigService,
    private emailNotificationService: SmsNotificationService
  ) {
    super(new Logger(EmployeeSmsNotifier.name));
  }

  protected async sendSmsIfEnabled<T extends NotificationEvent>(
    callback: (payload: T) => Promise<EmailNotificationData | null>,
    payload: T,
    payloadSendData: EmailPayloadSendData
  ) {
    const result = await callback(payload);
    if (!result?.enabledForEmployee) {
      this.logger.verbose(
        `Sms notification is disabled for employees for ${payload.name} event`
      );
      return;
    }

    const { subject, emailBody } = result;
    const { email, companyId } = payloadSendData;

    return await this.emailConfigService.sendSms(
      email,
      subject,
      emailBody,
      companyId
    );
  }

  async informAboutCreatedReservation(payload: ReservationCreatedEvent) {
    const { visits, companyData } = payload;
    const employees = visits.flatMap((visit) =>
      visit.visitParts.map((visitPart) => visitPart.employee)
    );

    await Promise.all(
      employees.map(async (employee) => {
        await this.sendSmsIfEnabled(
          this.emailNotificationService.reservationCreated,
          payload,
          { email: employee.email, companyId: companyData.id }
        );
      })
    );
  }

  async informAboutConfirmedReservation(payload: ReservationConfirmedEvent) {
    const { reservation, companyData } = payload;

    const uniqueEmployees = getUniqueEmployeesFromReservation(reservation);

    await Promise.all(
      uniqueEmployees.map(async (employee) => {
        await this.sendSmsIfEnabled(
          this.emailNotificationService.reservationConfirmed,
          payload,
          { email: employee.email, companyId: companyData.id }
        );
      })
    );
  }

  async informAboutCancelledReservation(payload: ReservationCancelledEvent) {
    const { reservation, companyData } = payload;

    const uniqueEmployees = getUniqueEmployeesFromReservation(reservation);

    await Promise.all(
      uniqueEmployees.map(async (employee) => {
        await this.sendSmsIfEnabled(
          this.emailNotificationService.reservationCancelled,
          payload,
          { email: employee.email, companyId: companyData.id }
        );
      })
    );
  }

  async informAboutChangedVisitStatus(payload: VisitStatusChangedEvent) {
    const { visit, companyData } = payload;

    const uniqueEmployees = getUniqueEmployeesFromVisit(visit);

    await Promise.all(
      uniqueEmployees.map(async (employee) => {
        await this.sendSmsIfEnabled(
          this.emailNotificationService.visitStatusChanged,
          payload,
          { email: employee.email, companyId: companyData.id }
        );
      })
    );
  }

  async informAboutChangedVisitData(payload: VisitDataChangedEvent) {
    const { newVisit, companyData } = payload;
    const uniqueEmployees = getUniqueEmployeesFromVisit(newVisit);

    await Promise.all(
      uniqueEmployees.map(async (employee) => {
        await this.sendSmsIfEnabled(
          this.emailNotificationService.visitDataChanged,
          payload,
          { email: employee.email, companyId: companyData.id }
        );
      })
    );
  }

  async informAboutCancelledVisit(payload: VisitCancelledEvent) {
    const { visit, companyData } = payload;

    const uniqueEmployees = getUniqueEmployeesFromVisit(visit);

    await Promise.all(
      uniqueEmployees.map(async (employee) => {
        await this.sendSmsIfEnabled(
          this.emailNotificationService.visitCancelled,
          payload,
          { email: employee.email, companyId: companyData.id }
        );
      })
    );
  }

  async informAboutCancelledVisitPart(payload: VisitPartCancelledEvent) {
    const { visitPart, companyData } = payload;
    await this.sendSmsIfEnabled(
      this.emailNotificationService.visitPartCancelled,
      payload,
      { email: visitPart.employee.email, companyId: companyData.id }
    );
  }
}
