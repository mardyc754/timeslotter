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
import { EmailConfigService } from '../email-config.service';
import { EmailNotificationContentService } from '../email-notification-content.service';
import { EmailNotifier } from './email.notifier';
import { EmailNotificationData, EmailPayloadSendData } from './types';

@Injectable()
export class ClientEmailNotifier extends EmailNotifier {
  constructor(
    private emailConfigService: EmailConfigService,
    private emailNotificationService: EmailNotificationContentService
  ) {
    super(new Logger(ClientEmailNotifier.name));
  }

  protected async sendEmailIfEnabled<T extends NotificationEvent>(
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

    return await this.emailConfigService.sendEmail(
      email,
      subject,
      emailBody,
      companyId
    );
  }

  async informAboutCreatedReservation(payload: ReservationCreatedEvent) {
    await this.sendEmailIfEnabled(
      this.emailNotificationService.reservationCreated,
      payload,
      { email: payload.clientData.email, companyId: payload.companyData.id }
    );
  }

  async informAboutPaidReservation(payload: ReservationPaidEvent) {
    await this.sendEmailIfEnabled(
      this.emailNotificationService.reservationPaid,
      payload,
      { email: payload.clientData.email, companyId: payload.companyData.id }
    );
  }

  async informAboutConfirmedReservation(payload: ReservationConfirmedEvent) {
    await this.sendEmailIfEnabled(
      this.emailNotificationService.reservationConfirmed,
      payload,
      { email: payload.clientData.email, companyId: payload.companyData.id }
    );
  }

  async informAboutCancelledReservation(payload: ReservationCancelledEvent) {
    await this.sendEmailIfEnabled(
      this.emailNotificationService.reservationCancelled,
      payload,
      { email: payload.clientData.email, companyId: payload.companyData.id }
    );
  }

  async informAboutChangedVisitStatus(payload: VisitStatusChangedEvent) {
    await this.sendEmailIfEnabled(
      this.emailNotificationService.visitStatusChanged,
      payload,
      { email: payload.clientData.email, companyId: payload.companyData.id }
    );
  }

  async informAboutPaidVisit(payload: VisitPaidEvent) {
    await this.sendEmailIfEnabled(
      this.emailNotificationService.visitPaid,
      payload,
      { email: payload.clientData.email, companyId: payload.companyData.id }
    );
  }

  async informAboutChangedVisitData(payload: VisitDataChangedEvent) {
    await this.sendEmailIfEnabled(
      this.emailNotificationService.visitDataChanged,
      payload,
      { email: payload.clientData.email, companyId: payload.companyData.id }
    );
  }

  async informAboutCancelledVisit(payload: VisitCancelledEvent) {
    await this.sendEmailIfEnabled(
      this.emailNotificationService.visitCancelled,
      payload,
      { email: payload.clientData.email, companyId: payload.companyData.id }
    );
  }

  async informAboutCancelledVisitPart(payload: VisitPartCancelledEvent) {
    await this.sendEmailIfEnabled(
      this.emailNotificationService.visitPartCancelled,
      payload,
      { email: payload.clientData.email, companyId: payload.companyData.id }
    );
  }
}
