import {
  canceledVisitPartForEmployee,
  createdReservationForEmployee,
  reservationStatusChangedForEmployee,
  visitDataChangedForEmployee,
  visitStatusChangedForEmployee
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

export class EmployeeEmailNotifier extends EmailNotifier {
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
    const { subject, emailBody } = createdReservationForEmployee(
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
      reservationStatusChangedForEmployee(reservation);

    this.sendEmail(email, subject, emailBody);
  }

  informAboutCancelledReservation(
    email: string,
    reservation: ReservationWithDetailedVisitParts
  ) {
    const { subject, emailBody } =
      reservationStatusChangedForEmployee(reservation);

    this.sendEmail(email, subject, emailBody);
  }

  informAboutChangedVisitStatus(
    email: string,
    visit: VisitWithVisitPartsWithServices
  ) {
    const { subject, emailBody } = visitStatusChangedForEmployee(visit);

    this.sendEmail(email, subject, emailBody);
  }

  informAboutChangedVisitData(
    email: string,
    oldVisit: VisitWithVisitPartsWithServices,
    newVisit: VisitWithVisitPartsWithServices
  ) {
    const { subject, emailBody } = visitDataChangedForEmployee(
      oldVisit,
      newVisit
    );

    this.sendEmail(email, subject, emailBody);
  }

  informAboutCancelledVisit(email: string, visitPart: VisitPartWithService) {
    const { subject, emailBody } = canceledVisitPartForEmployee(visitPart);

    this.sendEmail(email, subject, emailBody);
  }

  informAboutCancelledVisitPart(
    email: string,
    visitPart: VisitPartWithService
  ) {
    const { subject, emailBody } = canceledVisitPartForEmployee(visitPart);

    this.sendEmail(email, subject, emailBody);
  }
}
