import { NotificationEvent } from '@/notification/events/notification.event';
import { ReservationPaidEvent } from '@/notification/events/reservation-paid.event';
import { VisitPaidEvent } from '@/notification/events/visit-paid.event';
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
import { SmsNotificationContentService } from '../sms-notification-content.service';
import { SmsNotifier } from './sms.notifier';
import { SmsNotificationData, SmsPayloadSendData } from './types';

@Injectable()
export class EmployeeSmsNotifier extends SmsNotifier {
  constructor(
    private smsConfigService: SmsConfigService,
    private smsNotificationService: SmsNotificationContentService
  ) {
    super(new Logger(EmployeeSmsNotifier.name));
  }

  protected async sendSmsIfEnabled<T extends NotificationEvent>(
    callback: (payload: T) => Promise<SmsNotificationData | null>,
    payload: T,
    payloadSendData: SmsPayloadSendData
  ) {
    const result = await callback(payload);
    if (!result?.enabledForEmployee) {
      this.logger.verbose(
        `Sms notification is disabled for employees for ${payload.name} event`
      );
      return;
    }

    const { body } = result;
    const { to, companyId } = payloadSendData;

    if (!to) {
      this.logger.verbose(
        `Sms notification is disabled for employees for ${payload.name} event. No phone number provided`
      );
      return;
    }

    return await this.smsConfigService.sendSms(to, body, companyId);
  }

  async informAboutCreatedReservation(payload: ReservationCreatedEvent) {
    const { visits, companyData } = payload;
    const employees = visits.flatMap((visit) =>
      visit.visitParts.map((visitPart) => visitPart.employee)
    );

    await Promise.all(
      employees.map(async (employee) => {
        await this.sendSmsIfEnabled(
          this.smsNotificationService.reservationCreated,
          payload,
          { to: employee.phone, companyId: companyData.id }
        );
      })
    );
  }

  async informAboutPaidReservation(payload: ReservationPaidEvent) {
    const { visits, companyData } = payload;
    const employees = visits.flatMap((visit) =>
      visit.visitParts.map((visitPart) => visitPart.employee)
    );

    await Promise.all(
      employees.map(async (employee) => {
        await this.sendSmsIfEnabled(
          this.smsNotificationService.reservationPaid,
          payload,
          { to: employee.phone, companyId: companyData.id }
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
          this.smsNotificationService.reservationConfirmed,
          payload,
          { to: employee.phone, companyId: companyData.id }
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
          this.smsNotificationService.reservationCancelled,
          payload,
          { to: employee.phone, companyId: companyData.id }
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
          this.smsNotificationService.visitStatusChanged,
          payload,
          { to: employee.phone, companyId: companyData.id }
        );
      })
    );
  }

  async informAboutPaidVisit(payload: VisitPaidEvent) {
    const { visit, companyData } = payload;

    const uniqueEmployees = getUniqueEmployeesFromVisit(visit);

    await Promise.all(
      uniqueEmployees.map(async (employee) => {
        await this.sendSmsIfEnabled(
          this.smsNotificationService.visitPaid,
          payload,
          { to: employee.phone, companyId: companyData.id }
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
          this.smsNotificationService.visitDataChanged,
          payload,
          { to: employee.phone, companyId: companyData.id }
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
          this.smsNotificationService.visitCancelled,
          payload,
          { to: employee.phone, companyId: companyData.id }
        );
      })
    );
  }

  async informAboutCancelledVisitPart(payload: VisitPartCancelledEvent) {
    const { visitPart, companyData } = payload;
    await this.sendSmsIfEnabled(
      this.smsNotificationService.visitPartCancelled,
      payload,
      { to: visitPart.employee.phone, companyId: companyData.id }
    );
  }
}
