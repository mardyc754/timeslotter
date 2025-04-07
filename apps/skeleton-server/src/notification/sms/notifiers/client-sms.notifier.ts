import { NotificationEvent } from '@/notification/events/notification.event';
import { Injectable, Logger } from '@nestjs/common';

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
export class ClientSmsNotifier extends SmsNotifier {
  constructor(
    private smsConfigService: SmsConfigService,
    private smsNotificationService: SmsNotificationService
  ) {
    super(new Logger(ClientSmsNotifier.name));
  }

  protected async sendSmsIfEnabled<T extends NotificationEvent>(
    callback: (payload: T) => Promise<EmailNotificationData | null>,
    payload: T,
    payloadSendData: EmailPayloadSendData
  ) {
    const result = await callback(payload);
    if (!result?.enabledForClient) {
      this.logger.verbose(
        `Email notification is disabled for client for ${payload.name} event`
      );
      return;
    }

    const { subject, emailBody } = result;
    const { email, companyId } = payloadSendData;

    return await this.smsConfigService.sendSms(
      email,
      subject,
      emailBody,
      companyId
    );
  }

  async informAboutCreatedReservation(payload: ReservationCreatedEvent) {
    await this.sendSmsIfEnabled(
      this.smsNotificationService.reservationCreated,
      payload,
      { email: payload.clientEmail, companyId: payload.companyData.id }
    );
  }

  async informAboutConfirmedReservation(payload: ReservationConfirmedEvent) {
    await this.sendSmsIfEnabled(
      this.smsNotificationService.reservationConfirmed,
      payload,
      { email: payload.clientEmail, companyId: payload.companyData.id }
    );
  }

  async informAboutCancelledReservation(payload: ReservationCancelledEvent) {
    await this.sendSmsIfEnabled(
      this.smsNotificationService.reservationCancelled,
      payload,
      { email: payload.clientEmail, companyId: payload.companyData.id }
    );
  }

  async informAboutChangedVisitStatus(payload: VisitStatusChangedEvent) {
    await this.sendSmsIfEnabled(
      this.smsNotificationService.visitStatusChanged,
      payload,
      { email: payload.clientEmail, companyId: payload.companyData.id }
    );
  }

  async informAboutChangedVisitData(payload: VisitDataChangedEvent) {
    await this.sendSmsIfEnabled(
      this.smsNotificationService.visitDataChanged,
      payload,
      { email: payload.clientEmail, companyId: payload.companyData.id }
    );
  }

  async informAboutCancelledVisit(payload: VisitCancelledEvent) {
    await this.sendSmsIfEnabled(
      this.smsNotificationService.visitCancelled,
      payload,
      { email: payload.clientEmail, companyId: payload.companyData.id }
    );
  }

  async informAboutCancelledVisitPart(payload: VisitPartCancelledEvent) {
    await this.sendSmsIfEnabled(
      this.smsNotificationService.visitPartCancelled,
      payload,
      { email: payload.clientEmail, companyId: payload.companyData.id }
    );
  }
}
