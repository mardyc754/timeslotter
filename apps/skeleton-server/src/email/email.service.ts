import { Injectable, NotFoundException } from '@nestjs/common';
import type { Company, Prisma, Reservation } from '@prisma/client';
import { createTransport } from 'nodemailer';

import { PrismaService } from '@/common/prisma.service';
import type {
  ClientBasicData,
  EmployeeBasicData,
  ReservationWithDetailedVisitParts,
  ReservationWithVisitPartsWithServices,
  VisitPartWithService,
  VisitWithDetailedVisitParts,
  VisitWithDetailedVisitPartsAndServices,
  VisitWithVisitPartsWithEmployeeEmail,
  VisitWithVisitPartsWithServices
} from '@/common/prismaTypes';

import { endOfDay, isAfter } from '@/utils/dateUtils';
import { getVisitStatusDescription } from '@/utils/visitUtils';

@Injectable()
export class EmailService {
  constructor(private prismaService: PrismaService) {}

  private async sendEmail(
    to: string,
    subject: string,
    text: string,
    companyId: Company['id']
  ) {
    const companyData = await this.prismaService.company.findUnique({
      where: { id: companyId },
      include: { emailServerConfig: true }
    });

    if (!companyData || !companyData.emailServerConfig) {
      throw new NotFoundException(
        'Email server config not found or not configured for requested company'
      );
    }

    const { emailServerConfig } = companyData;

    // example config
    // const transporter = createTransport({
    //   host: 'smtp.gmail.com',
    //   // service: 'gmail',
    //   port: 587, // or 465 for secure
    //   secure: process.env.EMAIL_SECURE === 'true',
    //   auth: {
    //     user: process.env.EMAIL_USER,
    //     pass: process.env.EMAIL_PASS
    //   }
    // });
    const transporter = createTransport({
      host: emailServerConfig.host,
      port: emailServerConfig.port,
      secure: emailServerConfig.secure,
      auth: {
        user: emailServerConfig.authUser,
        pass: emailServerConfig.authPassword
      }
    });

    return transporter.sendMail({
      from: `${companyData.name} <${process.env.EMAIL_USER}>`, // TODO: change to actual company name
      to,
      subject,
      text
    });
  }

  public async informClientAboutCreatedReservation(
    client: ClientBasicData,
    reservation: Reservation,
    visits: VisitWithDetailedVisitPartsAndServices[]
  ) {
    const { name } = reservation;

    const firstVisitPart = visits[0].visitParts[0];
    const lastVisit = visits[visits.length - 1];
    const lastVisitPart = lastVisit.visitParts[lastVisit.visitParts.length - 1];
    return await this.sendEmail(
      client.email,
      `Reservation with ${name} has been created`,
      `Your reservation with name ${name} has been created
Details:
Start: ${firstVisitPart.startDate}
End: ${lastVisitPart?.endDate}

Details:
<ul>
  ${visits
    .map((visit) =>
      visit.visitParts.map(
        (visitPart) =>
          `<li>${visitPart.service.name}: ${visitPart.startDate} - ${visitPart.endDate}, ${visitPart.employee.firstName} ${visitPart.employee.lastName}</li>`
      )
    )
    .join('')}
Thank you for using our service.`,
      client.companyId
    );
  }

  public async informEmployeesAboutNewReservation(
    employees: EmployeeBasicData[],
    visits: VisitWithDetailedVisitParts[]
  ) {
    employees.forEach(async (employee) => {
      await this.sendEmail(
        employee.email,
        'Upcoming visits',
        `You have upcoming visits
          Details:
          <ul>
            ${visits
              .flatMap((visit) => visit.visitParts)
              .filter((visitPart) => visitPart.employeeId === employee.id)
              .map(
                (visitPart) =>
                  `<li>${visitPart.service.name}: ${visitPart.startDate} - ${visitPart.endDate}</li>`
              )}
          </ul>
        `,
        employee.companyId
      );
    });
  }

  public async informEmployeeAboutReservationStatusChange(
    employee: EmployeeBasicData,
    reservation: ReservationWithVisitPartsWithServices
  ) {
    return await this.sendEmail(
      employee.email,
      'Reservation status change',
      `Following visits changed status:
      <ul>
        ${reservation.visits
          .flatMap((visit) =>
            visit.visitParts.map(
              (visitPart) =>
                `<li>${visitPart.service.name}: ${visitPart.startDate} - ${visitPart.endDate} - status changed to ${visitPart.status}</li>`
            )
          )
          .join('')}
      </ul>
      From client: ${reservation.bookerFirstName} ${reservation.bookerLastName}
      `,
      employee.companyId
    );
  }

  public async informEmployeesAboutReservationStatusChange(
    reservation: ReservationWithDetailedVisitParts
  ) {
    const uniqueEmployees = reservation.visits
      .flatMap((visit) =>
        visit.visitParts.map((visitPart) => visitPart.employee)
      )
      .filter(
        (emp, index, self) =>
          index === self.findIndex((employee) => employee.id === emp.id)
      );

    uniqueEmployees.forEach((employee) => {
      this.informEmployeeAboutReservationStatusChange(employee, reservation);
    });
  }

  public async informEmployeeAboutUpcomingVisits(
    employee: EmployeeBasicData,
    visits: Prisma.EmployeeGetPayload<{
      include: { visitParts: { include: { service: true } } };
    }>['visitParts']
  ) {
    const now = new Date();

    const todayVisits = visits.filter(
      (visit) =>
        isAfter(visit.startDate, now) && isAfter(endOfDay(now), visit.endDate)
    );

    return await this.sendEmail(
      employee.email,
      'Upcoming visits',
      `You have upcoming visits
        Details:
        <ul>
          ${todayVisits.map((visit) => `<li>${visit.service.name} - ${visit.startDate} - ${visit.endDate}</li>`)}
        </ul>
      `,
      employee.companyId
    );
  }

  public async informClientAboutReservationStatusChange(
    client: ClientBasicData,
    reservation: ReservationWithVisitPartsWithServices
  ) {
    return await this.sendEmail(
      client.email,
      'Reservation status change',
      `Your reservation with name ${reservation.name} has changed status to ${getVisitStatusDescription(reservation.visits.flatMap((visit) => visit.visitParts))}`,
      client.companyId
    );
  }

  public async informClientAboutVisitStatusChange(
    client: ClientBasicData,
    visit: VisitWithVisitPartsWithServices
  ) {
    const { id, visitParts } = visit;
    return await this.sendEmail(
      client.email,
      'Visit status change',
      `Your visit with id ${id} from ${visit.visitParts[0].startDate} has changed status to ${getVisitStatusDescription(visitParts)}
      Affected services:
      <ul>
        ${visitParts
          .map(
            (visitPart) =>
              `<li>${visitPart.service.name} ${visitPart.startDate} - ${visitPart.endDate}</li>`
          )
          .join('')}
      </ul>
      `,
      client.companyId
    );
  }

  public async informClientAboutVisitDataChange(
    client: ClientBasicData,
    oldVisit: VisitWithVisitPartsWithServices,
    newVisit: VisitWithVisitPartsWithServices
  ) {
    const { id, visitParts } = newVisit;
    return await this.sendEmail(
      client.email,
      'Visit data change',
      `Your visit with id ${id} from ${newVisit.visitParts[0].startDate} has changed data.
      Old visit data:
      <ul>
        ${oldVisit.visitParts
          .map(
            (visitPart) =>
              `<li>${visitPart.service.name} ${visitPart.startDate} - ${visitPart.endDate}</li>`
          )
          .join('')}
      </ul>
      
      New visit data:
      <ul>
        ${visitParts
          .map(
            (visitPart) =>
              `<li>${visitPart.service.name} ${visitPart.startDate} - ${visitPart.endDate}</li>`
          )
          .join('')}
      </ul>
      `,
      client.companyId
    );
  }

  public async informEmployeeAboutVisitDataChange(
    employee: EmployeeBasicData,
    oldVisit: VisitWithVisitPartsWithEmployeeEmail,
    newVisit: VisitWithVisitPartsWithEmployeeEmail
  ) {
    const startDate = newVisit.visitParts[0].startDate;

    return await this.sendEmail(
      employee.email,
      'Visit data change',
      `Following visits from ${startDate} have data changed:
      <ul>
      ${oldVisit.visitParts
        .filter((visitPart) => visitPart.employee.email === employee.email)
        .map(
          (visitPart) =>
            `<li>${visitPart.id}: ${visitPart.service.name} ${visitPart.startDate} - ${visitPart.endDate}</li>`
        )
        .join('')}
      </ul>
      New data:
      <ul>
        ${newVisit.visitParts
          .filter((visitPart) => visitPart.employee.email === employee.email)
          .map(
            (visitPart) =>
              `<li>${visitPart.id}: ${visitPart.service.name} ${visitPart.startDate} - ${visitPart.endDate}</li>`
          )
          .join('')}
      </ul>
    `,
      employee.companyId
    );
  }

  public async informEmployeesAboutVisitDataChange(
    oldVisit: VisitWithVisitPartsWithEmployeeEmail,
    newVisit: VisitWithVisitPartsWithEmployeeEmail
  ) {
    const uniqueEmployees = newVisit.visitParts
      .map((visitPart) => visitPart.employee)
      .filter(
        (emp, index, self) =>
          index === self.findIndex((employee) => employee.id === emp.id)
      );

    uniqueEmployees.forEach((employee) => {
      this.informEmployeeAboutVisitDataChange(employee, oldVisit, newVisit);
    });
  }

  public async informEmployeeAboutVisitStatusChange(
    employee: EmployeeBasicData,
    visit: VisitWithVisitPartsWithEmployeeEmail
  ) {
    const startDate = visit.visitParts[0].startDate;

    return await this.sendEmail(
      employee.email,
      'Visit status change',
      `Following visits from ${startDate} have changed status:
      <ul>
        ${visit.visitParts
          .filter((visitPart) => visitPart.employee.email === employee.email)
          .map(
            (visitPart) =>
              `<li>${visitPart.id}: ${visitPart.service.name} ${visitPart.startDate} - ${visitPart.endDate}</li>`
          )
          .join('')}
      </ul>
    `,
      employee.companyId
    );
  }

  public async informEmployeesAboutVisitStatusChange(
    visit: VisitWithVisitPartsWithEmployeeEmail
  ) {
    const uniqueEmployees = visit.visitParts
      .map((visitPart) => visitPart.employee)
      .filter(
        (emp, index, self) =>
          index === self.findIndex((employee) => employee.id === emp.id)
      );

    uniqueEmployees.forEach((email) => {
      this.informEmployeeAboutVisitStatusChange(email, visit);
    });
  }

  public async informClientAboutCanceledReservation(
    client: ClientBasicData,
    reservationData: ReservationWithVisitPartsWithServices
  ) {
    return await this.sendEmail(
      client.email,
      'Reservation canceled',
      `Your reservation with name ${reservationData.name} has been canceled
      Canceled visits:
      <ul>
        ${reservationData.visits
          .flatMap((visit) =>
            visit.visitParts.map(
              (visitPart) =>
                `<li>${visitPart.id}: ${visitPart.service.name} ${visitPart.startDate} - ${visitPart.endDate}</li>`
            )
          )
          .join('')}
      </ul>`,
      client.companyId
    );
  }

  public async informClientAboutCanceledVisitPart(
    client: ClientBasicData,
    visitPart: VisitPartWithService
  ) {
    return await this.sendEmail(
      client.email,
      'Visit part canceled',
      `Your visit part with id ${visitPart.id} has been canceled
      Service: ${visitPart.service.name}
      Start: ${visitPart.startDate}
      End: ${visitPart.endDate}
      `,
      client.companyId
    );
  }

  public async informEmployeeAboutCanceledVisitPart(
    employee: EmployeeBasicData,
    visitPart: VisitPartWithService
  ) {
    return await this.sendEmail(
      employee.email,
      'Visit part canceled',
      `Visit part with id ${visitPart.id} has been canceled
      Service: ${visitPart.service.name}
      Start: ${visitPart.startDate}
      End: ${visitPart.endDate}
      `,
      employee.companyId
    );
  }
}
