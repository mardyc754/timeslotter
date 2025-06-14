import { NotificationEvent } from '@/notification/events/notification.event';
import { ReservationPaidEvent } from '@/notification/events/reservation-paid.event';
import { VisitPaidEvent } from '@/notification/events/visit-paid.event';
import { Injectable, Logger } from '@nestjs/common';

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
export class ClientSmsNotifier extends SmsNotifier {
  constructor(
    private smsConfigService: SmsConfigService,
    private smsNotificationService: SmsNotificationContentService
  ) {
    super(new Logger(ClientSmsNotifier.name));
  }

  protected async sendSmsIfEnabled<T extends NotificationEvent>(
    callback: (payload: T) => Promise<SmsNotificationData | null>,
    payload: T,
    payloadSendData: SmsPayloadSendData
  ) {
    const result = await callback(payload);
    if (!result?.enabledForClient) {
      this.logger.verbose(
        `SMS notification is disabled for client for ${payload.name} event`
      );
      return;
    }

    const { body } = result;
    const { to, companyId } = payloadSendData;

    if (!to) {
      this.logger.verbose(
        `SMS notification is disabled for client for ${payload.name} event. No phone number provided`
      );
      return;
    }

    return await this.smsConfigService.sendSms(to, body, companyId);
  }

  async informAboutCreatedReservation(payload: ReservationCreatedEvent) {
    await this.sendSmsIfEnabled(
      this.smsNotificationService.reservationCreated,
      payload,
      { to: payload.clientData.phone, companyId: payload.companyData.id }
    );
  }

  async informAboutPaidReservation(payload: ReservationPaidEvent) {
    await this.sendSmsIfEnabled(
      this.smsNotificationService.reservationPaid,
      payload,
      { to: payload.clientData.phone, companyId: payload.companyData.id }
    );
  }

  async informAboutConfirmedReservation(payload: ReservationConfirmedEvent) {
    await this.sendSmsIfEnabled(
      this.smsNotificationService.reservationConfirmed,
      payload,
      { to: payload.clientData.phone, companyId: payload.companyData.id }
    );
  }

  async informAboutCancelledReservation(payload: ReservationCancelledEvent) {
    await this.sendSmsIfEnabled(
      this.smsNotificationService.reservationCancelled,
      payload,
      { to: payload.clientData.phone, companyId: payload.companyData.id }
    );
  }

  async informAboutChangedVisitStatus(payload: VisitStatusChangedEvent) {
    await this.sendSmsIfEnabled(
      this.smsNotificationService.visitStatusChanged,
      payload,
      { to: payload.clientData.phone, companyId: payload.companyData.id }
    );
  }

  async informAboutPaidVisit(payload: VisitPaidEvent) {
    await this.sendSmsIfEnabled(
      this.smsNotificationService.visitPaid,
      payload,
      { to: payload.clientData.phone, companyId: payload.companyData.id }
    );
  }

  async informAboutChangedVisitData(payload: VisitDataChangedEvent) {
    await this.sendSmsIfEnabled(
      this.smsNotificationService.visitDataChanged,
      payload,
      { to: payload.clientData.phone, companyId: payload.companyData.id }
    );
  }

  async informAboutCancelledVisit(payload: VisitCancelledEvent) {
    await this.sendSmsIfEnabled(
      this.smsNotificationService.visitCancelled,
      payload,
      { to: payload.clientData.phone, companyId: payload.companyData.id }
    );
  }

  async informAboutCancelledVisitPart(payload: VisitPartCancelledEvent) {
    await this.sendSmsIfEnabled(
      this.smsNotificationService.visitPartCancelled,
      payload,
      { to: payload.clientData.phone, companyId: payload.companyData.id }
    );
  }
}
