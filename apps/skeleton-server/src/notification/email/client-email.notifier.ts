import {
  canceledReservationForClient,
  canceledVisitForClient,
  canceledVisitPartForClient,
  createdReservationForClient,
  reservationStatusChangedForClient,
  visitDataChangedForClient,
  visitStatusChangedForClient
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
    clientEmail,
    reservation,
    companyId
  }: ReservationConfirmedEvent) {
    const { subject, emailBody } =
      reservationStatusChangedForClient(reservation);
    await this.emailConfigService.sendEmail(
      clientEmail,
      subject,
      emailBody,
      companyId
    );
  }

  async informAboutCancelledReservation({
    clientEmail,
    reservation,
    companyId
  }: ReservationCancelledEvent) {
    const { subject, emailBody } = canceledReservationForClient(reservation);

    await this.emailConfigService.sendEmail(
      clientEmail,
      subject,
      emailBody,
      companyId
    );
  }

  async informAboutChangedVisitStatus({
    clientEmail,
    visit,
    companyId
  }: VisitStatusChangedEvent) {
    const { subject, emailBody } = visitStatusChangedForClient(visit);

    return await this.emailConfigService.sendEmail(
      clientEmail,
      subject,
      emailBody,
      companyId
    );
  }

  async informAboutChangedVisitData({
    clientEmail,
    oldVisit,
    newVisit,
    companyId
  }: VisitDataChangedEvent) {
    const { subject, emailBody } = visitDataChangedForClient(
      oldVisit,
      newVisit
    );

    await this.emailConfigService.sendEmail(
      clientEmail,
      subject,
      emailBody,
      companyId
    );
  }

  async informAboutCancelledVisit({
    clientEmail,
    visit,
    companyId
  }: VisitCancelledEvent) {
    const { subject, emailBody } = canceledVisitForClient(visit);

    await this.emailConfigService.sendEmail(
      clientEmail,
      subject,
      emailBody,
      companyId
    );
  }

  async informAboutCancelledVisitPart({
    clientEmail,
    visitPart,
    companyId
  }: VisitPartCancelledEvent) {
    const { subject, emailBody } = canceledVisitPartForClient(visitPart);

    await this.emailConfigService.sendEmail(
      clientEmail,
      subject,
      emailBody,
      companyId
    );
  }
}
