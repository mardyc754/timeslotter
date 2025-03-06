import {
  canceledReservationForClient,
  canceledVisitPartForClient,
  createdReservationForClient,
  reservationStatusChangedForClient,
  visitDataChangedForClient,
  visitStatusChangedForClient
} from '@/email/defaultEmailTemplates';
import { Reservation } from '@prisma/client';
import type { createTransport } from 'nodemailer';

import {
  CompanyWithEmailServerConfig,
  ReservationWithDetailedVisitParts,
  VisitPartWithService,
  VisitWithDetailedVisitParts,
  VisitWithVisitPartsWithServices
} from '@/common/prismaTypes';

import { EmailNotifier } from './EmailNotifier';

export class ClientEmailNotifier extends EmailNotifier {
  constructor(
    transporter: ReturnType<typeof createTransport>,
    companyData: CompanyWithEmailServerConfig
  ) {
    super(transporter, companyData);
  }

  informAboutCreatedReservation(
    email: string,
    reservationName: Reservation['name'],
    visits: VisitWithDetailedVisitParts[]
  ) {
    const { subject, emailBody } = createdReservationForClient(
      reservationName,
      visits
    );

    this.sendEmail(email, subject, emailBody);
  }

  informAboutConfirmedReservation(
    email: string,
    reservation: ReservationWithDetailedVisitParts
  ) {
    const { subject, emailBody } =
      reservationStatusChangedForClient(reservation);
    this.sendEmail(email, subject, emailBody);
  }

  informAboutCancelledReservation(
    email: string,
    reservation: ReservationWithDetailedVisitParts
  ) {
    const { subject, emailBody } = canceledReservationForClient(reservation);

    this.sendEmail(email, subject, emailBody);
  }

  informAboutChangedVisitStatus(
    email: string,
    visit: VisitWithVisitPartsWithServices
  ) {
    const { subject, emailBody } = visitStatusChangedForClient(visit);

    return this.sendEmail(email, subject, emailBody);
  }

  informAboutChangedVisitData(
    email: string,
    oldVisit: VisitWithVisitPartsWithServices,
    newVisit: VisitWithVisitPartsWithServices
  ) {
    const { subject, emailBody } = visitDataChangedForClient(
      oldVisit,
      newVisit
    );

    this.sendEmail(email, subject, emailBody);
  }

  informAboutCancelledVisit(email: string, visitPart: VisitPartWithService) {
    const { subject, emailBody } = canceledVisitPartForClient(visitPart);

    this.sendEmail(email, subject, emailBody);
  }

  informAboutCancelledVisitPart(
    email: string,
    visitPart: VisitPartWithService
  ) {
    const { subject, emailBody } = canceledVisitPartForClient(visitPart);

    this.sendEmail(email, subject, emailBody);
  }
}
