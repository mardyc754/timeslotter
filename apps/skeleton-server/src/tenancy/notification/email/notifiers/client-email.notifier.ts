import { NotificationEvent } from '@/tenancy/notification/events/notification.event';
import { ReservationPaidEvent } from '@/tenancy/notification/events/reservation-paid.event';
import { VisitPaidEvent } from '@/tenancy/notification/events/visit-paid.event';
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

    const { subject, body } = result;
    const { email, companyId } = payloadSendData;

    return await this.emailConfigService.sendEmail(
      email,
      subject,
      body,
      companyId
    );
  }

  async reservationCreated(payload: ReservationCreatedEvent) {
    await this.sendEmailIfEnabled(
      this.emailNotificationService.reservationCreated,
      payload,
      { email: payload.clientData.email, companyId: payload.companyData.id }
    );
  }

  async reservationPaid(payload: ReservationPaidEvent) {
    await this.sendEmailIfEnabled(
      this.emailNotificationService.reservationPaid,
      payload,
      { email: payload.clientData.email, companyId: payload.companyData.id }
    );
  }

  async reservationConfirmed(payload: ReservationConfirmedEvent) {
    await this.sendEmailIfEnabled(
      this.emailNotificationService.reservationConfirmed,
      payload,
      { email: payload.clientData.email, companyId: payload.companyData.id }
    );
  }

  async reservationCancelled(payload: ReservationCancelledEvent) {
    await this.sendEmailIfEnabled(
      this.emailNotificationService.reservationCancelled,
      payload,
      { email: payload.clientData.email, companyId: payload.companyData.id }
    );
  }

  async visitStatusChanged(payload: VisitStatusChangedEvent) {
    await this.sendEmailIfEnabled(
      this.emailNotificationService.visitStatusChanged,
      payload,
      { email: payload.clientData.email, companyId: payload.companyData.id }
    );
  }

  async visitPaid(payload: VisitPaidEvent) {
    await this.sendEmailIfEnabled(
      this.emailNotificationService.visitPaid,
      payload,
      { email: payload.clientData.email, companyId: payload.companyData.id }
    );
  }

  async visitDataChanged(payload: VisitDataChangedEvent) {
    await this.sendEmailIfEnabled(
      this.emailNotificationService.visitDataChanged,
      payload,
      { email: payload.clientData.email, companyId: payload.companyData.id }
    );
  }

  async visitCancelled(payload: VisitCancelledEvent) {
    await this.sendEmailIfEnabled(
      this.emailNotificationService.visitCancelled,
      payload,
      { email: payload.clientData.email, companyId: payload.companyData.id }
    );
  }

  async visitPartCancelled(payload: VisitPartCancelledEvent) {
    await this.sendEmailIfEnabled(
      this.emailNotificationService.visitPartCancelled,
      payload,
      { email: payload.clientData.email, companyId: payload.companyData.id }
    );
  }
}
