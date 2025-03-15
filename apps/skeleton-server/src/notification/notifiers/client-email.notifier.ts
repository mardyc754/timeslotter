import {
  canceledReservationForClient,
  canceledVisitPartForClient,
  createdReservationForClient,
  reservationStatusChangedForClient,
  visitDataChangedForClient,
  visitStatusChangedForClient
} from '@/email/defaultEmailTemplates';
import type { createTransport } from 'nodemailer';

import { CompanyWithEmailServerConfig } from '@/common/prismaTypes';

import { ReservationCancelledEvent } from '../events/reservation-cancelled.event';
import { ReservationConfirmedEvent } from '../events/reservation-confirmed.event';
import { ReservationCreatedEvent } from '../events/reservation-created.event';
import { VisitCancelledEvent } from '../events/visit-cancelled.event';
import { VisitDataChangedEvent } from '../events/visit-data-changed.event';
import { VisitStatusChangedEvent } from '../events/visit-status-changed.event';
import { EmailNotifier } from './email.notifier';

export class ClientEmailNotifier extends EmailNotifier {
  constructor(
    transporter: ReturnType<typeof createTransport>,
    companyData: CompanyWithEmailServerConfig
  ) {
    super(transporter, companyData);
  }

  informAboutCreatedReservation({
    clientEmail,
    reservationName,
    visits
  }: ReservationCreatedEvent) {
    const { subject, emailBody } = createdReservationForClient(
      reservationName,
      visits
    );

    this.sendEmail(clientEmail, subject, emailBody);
  }

  informAboutConfirmedReservation({
    email,
    reservation
  }: ReservationConfirmedEvent) {
    const { subject, emailBody } =
      reservationStatusChangedForClient(reservation);
    this.sendEmail(email, subject, emailBody);
  }

  informAboutCancelledReservation({
    email,
    reservation
  }: ReservationCancelledEvent) {
    const { subject, emailBody } = canceledReservationForClient(reservation);

    this.sendEmail(email, subject, emailBody);
  }

  informAboutChangedVisitStatus({ email, visit }: VisitStatusChangedEvent) {
    const { subject, emailBody } = visitStatusChangedForClient(visit);

    return this.sendEmail(email, subject, emailBody);
  }

  informAboutChangedVisitData({
    email,
    oldVisit,
    newVisit
  }: VisitDataChangedEvent) {
    const { subject, emailBody } = visitDataChangedForClient(
      oldVisit,
      newVisit
    );

    this.sendEmail(email, subject, emailBody);
  }

  informAboutCancelledVisit({ email, visitPart }: VisitCancelledEvent) {
    const { subject, emailBody } = canceledVisitPartForClient(visitPart);

    this.sendEmail(email, subject, emailBody);
  }

  informAboutCancelledVisitPart({ email, visitPart }: VisitCancelledEvent) {
    const { subject, emailBody } = canceledVisitPartForClient(visitPart);

    this.sendEmail(email, subject, emailBody);
  }
}
