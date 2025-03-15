import {
  canceledReservationForClient,
  canceledVisitPartForClient,
  createdReservationForClient,
  reservationStatusChangedForClient,
  visitDataChangedForClient,
  visitStatusChangedForClient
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
export class ClientEmailNotifier implements INotifier {
  constructor(private emailConfigService: EmailConfigService) {}

  async informAboutCreatedReservation({
    clientEmail,
    reservationName,
    visits,
    companyId
  }: ReservationCreatedEvent) {
    const { subject, emailBody } = createdReservationForClient(
      reservationName,
      visits
    );

    await this.emailConfigService.sendEmail(
      clientEmail,
      subject,
      emailBody,
      companyId
    );
  }

  async informAboutConfirmedReservation({
    email,
    reservation,
    companyId
  }: ReservationConfirmedEvent) {
    const { subject, emailBody } =
      reservationStatusChangedForClient(reservation);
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
    const { subject, emailBody } = canceledReservationForClient(reservation);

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
    const { subject, emailBody } = visitStatusChangedForClient(visit);

    return await this.emailConfigService.sendEmail(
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
    const { subject, emailBody } = visitDataChangedForClient(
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
    const { subject, emailBody } = canceledVisitPartForClient(visitPart);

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
    const { subject, emailBody } = canceledVisitPartForClient(visitPart);

    await this.emailConfigService.sendEmail(
      email,
      subject,
      emailBody,
      companyId
    );
  }
}
