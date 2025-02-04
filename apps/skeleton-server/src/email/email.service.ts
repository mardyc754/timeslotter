import { Injectable } from '@nestjs/common';
import { Client, Reservation, Visit, VisitPart } from '@prisma/client';
import { Transporter, createTransport } from 'nodemailer';

@Injectable()
export class EmailService {
  private transporter: Transporter;

  constructor() {
    this.transporter = createTransport({
      host: 'smtp.gmail.com',
      service: 'gmail',
      port: 587, // or 465 for secure
      secure: process.env.EMAIL_SECURE === 'true',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
  }

  private sendEmail(to: string, subject: string, text: string) {
    return this.transporter.sendMail({
      from: `Company name <${process.env.EMAIL_USER}>`, // TODO: change to company name
      to,
      subject,
      text
    });
  }

  public informClientAboutCreatedReservation(
    email: Client['email'],
    reservationData: Reservation & {
      visits: Array<Visit & { visitParts: VisitPart[] }>;
    } // TODO: change to full reservation data type
  ) {
    const { name } = reservationData;

    const firstVisitPart = reservationData.visits[0].visitParts[0];
    const lastVisitPart = reservationData.visits.at(-1)?.visitParts.at(-1);
    return this.sendEmail(
      email,
      `Reservation with ${name} has been created`,
      `Your reservation with name ${name} has been created
Details:
Start: ${firstVisitPart.startDate}
End: ${lastVisitPart?.endDate}
Thank you for using our service.
      `
    );
  }

  public informEmployeeAboutUpcomingVisits(email: string, visits: VisitPart[]) {
    // TODO: Add link for reservation confirmation
    return this.sendEmail(
      email,
      'Upcoming visits',
      `You have upcoming visits
        Details:
        <ul>
          ${visits.map((visit) => `<li>${visit.id}</li>`)}
        </ul>
      `
    );
  }

  public informClientAboutVisitStatusChange(
    email: string,
    visit: Visit & { visitParts: VisitPart[] }
  ) {
    return this.sendEmail(
      email,
      'Visit status change',
      // `Your visit with id ${visit.id} has changed status to ${visit.status}`
      `Your visit with id ${visit.id} has changed status to ${visit.visitParts[0].status}` // TODO: change to visitPart status
    );
  }

  public informEmployeeAboutVisitStatusChange(
    email: string,
    visitPart: VisitPart[]
  ) {
    return this.sendEmail(
      email,
      'Visit status change',
      `Your visit with id ${visitPart[0].id} has changed status to ${visitPart[0].status} ` // TODO: change to visitPart status
    );
  }

  public informClientAboutReservationDateChange(
    email: string,
    reservation: Reservation
  ) {
    return this.sendEmail(
      email,
      'Reservation date change',
      `Your reservation with name ${reservation.name} has changed date`
    );
  }

  public informClientAboutCanceledReservation(
    email: string,
    reservationData: Reservation & {
      visits: Array<Visit & { visitParts: VisitPart[] }>;
    } // TODO: change to full reservation data type
  ) {
    return this.sendEmail(
      email,
      'Reservation canceled',
      `Your reservation with name ${reservationData.name} has been canceled`
    );
  }
}
