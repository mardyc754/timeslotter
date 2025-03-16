import {
  canceledReservationForClient,
  canceledVisitForClient,
  canceledVisitPartForClient,
  createdReservationForClient,
  reservationStatusChangedForClient,
  visitDataChangedForClient,
  visitStatusChangedForClient
} from '@/notification/utils/clientEmailTemplates';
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
export class ClientEmailNotifier implements INotifier {
  constructor(
    private emailConfigService: EmailConfigService,
    private emailNotificationService: EmailNotificationService
  ) {}

  async informAboutCreatedReservation(payload: ReservationCreatedEvent) {
    const { clientEmail, companyId, reservationName, visits } = payload;

    const { subject, emailBody } =
      (await this.emailNotificationService.reservationCreated(payload)) ??
      createdReservationForClient(reservationName, visits);

    await this.emailConfigService.sendEmail(
      clientEmail,
      subject,
      emailBody,
      companyId
    );
  }

  async informAboutConfirmedReservation(payload: ReservationConfirmedEvent) {
    const { clientEmail, companyId, reservation } = payload;

    const { subject, emailBody } =
      (await this.emailNotificationService.reservationConfirmed(payload)) ??
      reservationStatusChangedForClient(reservation);

    await this.emailConfigService.sendEmail(
      clientEmail,
      subject,
      emailBody,
      companyId
    );
  }

  async informAboutCancelledReservation(payload: ReservationCancelledEvent) {
    const { clientEmail, companyId, reservation } = payload;

    const { subject, emailBody } =
      (await this.emailNotificationService.reservationCancelled(payload)) ??
      canceledReservationForClient(reservation);

    await this.emailConfigService.sendEmail(
      clientEmail,
      subject,
      emailBody,
      companyId
    );
  }

  async informAboutChangedVisitStatus(payload: VisitStatusChangedEvent) {
    const { clientEmail, companyId, visit } = payload;

    const { subject, emailBody } =
      (await this.emailNotificationService.visitStatusChanged(payload)) ??
      visitStatusChangedForClient(visit);

    return await this.emailConfigService.sendEmail(
      clientEmail,
      subject,
      emailBody,
      companyId
    );
  }

  async informAboutChangedVisitData(payload: VisitDataChangedEvent) {
    const { clientEmail, companyId, oldVisit, newVisit } = payload;

    const { subject, emailBody } =
      (await this.emailNotificationService.visitDataChanged(payload)) ??
      visitDataChangedForClient(oldVisit, newVisit);

    await this.emailConfigService.sendEmail(
      clientEmail,
      subject,
      emailBody,
      companyId
    );
  }

  async informAboutCancelledVisit(payload: VisitCancelledEvent) {
    const { clientEmail, companyId, visit } = payload;
    const { subject, emailBody } =
      (await this.emailNotificationService.visitCancelled(payload)) ??
      canceledVisitForClient(visit);

    await this.emailConfigService.sendEmail(
      clientEmail,
      subject,
      emailBody,
      companyId
    );
  }

  async informAboutCancelledVisitPart(payload: VisitPartCancelledEvent) {
    const { clientEmail, companyId, visitPart } = payload;

    const { subject, emailBody } =
      (await this.emailNotificationService.visitPartCancelled(payload)) ??
      canceledVisitPartForClient(visitPart);

    await this.emailConfigService.sendEmail(
      clientEmail,
      subject,
      emailBody,
      companyId
    );
  }
}
