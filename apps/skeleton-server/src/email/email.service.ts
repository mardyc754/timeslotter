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

import {
  canceledReservationForClient,
  canceledVisitPartForClient,
  canceledVisitPartForEmployee,
  createdReservationForClient,
  createdReservationForEmployee,
  reservationStatusChangedForClient,
  reservationStatusChangedForEmployee,
  visitDataChangedForClient,
  visitDataChangedForEmployee,
  visitStatusChangedForClient,
  visitStatusChangedForEmployee
} from './defaultEmailTemplates';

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
      from: `${companyData.name} <${emailServerConfig.authUser}>`,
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
    const { subject, emailBody } = createdReservationForClient(
      reservation.name,
      visits
    );

    return await this.sendEmail(
      client.email,
      subject,
      emailBody,
      client.companyId
    );
  }

  public async informEmployeesAboutNewReservation(
    employees: EmployeeBasicData[],
    visits: VisitWithDetailedVisitPartsAndServices[]
  ) {
    employees.forEach(async (employee) => {
      const employeeVisits = visits.filter(
        (visit) =>
          visit.visitParts.find(
            (visitPart) => visitPart.employeeId === employee.id
          ) !== undefined
      );

      const { subject, emailBody } = createdReservationForEmployee(
        'aaaa', // TODO: change this
        employeeVisits
      );

      await this.sendEmail(
        employee.email,
        subject,
        emailBody,
        employee.companyId
      );
    });
  }

  public async informEmployeeAboutReservationStatusChange(
    employee: EmployeeBasicData,
    reservation: ReservationWithDetailedVisitParts
  ) {
    const { subject, emailBody } =
      reservationStatusChangedForEmployee(reservation);

    return await this.sendEmail(
      employee.email,
      subject,
      emailBody,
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

  // TODO: improve this method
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
    const { subject, emailBody } =
      reservationStatusChangedForClient(reservation);
    return await this.sendEmail(
      client.email,
      subject,
      emailBody,
      client.companyId
    );
  }

  public async informClientAboutVisitStatusChange(
    client: ClientBasicData,
    visit: VisitWithVisitPartsWithServices
  ) {
    const { subject, emailBody } = visitStatusChangedForClient(visit);

    return await this.sendEmail(
      client.email,
      subject,
      emailBody,
      client.companyId
    );
  }

  public async informClientAboutVisitDataChange(
    client: ClientBasicData,
    oldVisit: VisitWithVisitPartsWithServices,
    newVisit: VisitWithVisitPartsWithServices
  ) {
    const { subject, emailBody } = visitDataChangedForClient(
      oldVisit,
      newVisit
    );

    return await this.sendEmail(
      client.email,
      subject,
      emailBody,
      client.companyId
    );
  }

  public async informEmployeeAboutVisitDataChange(
    employee: EmployeeBasicData,
    oldVisit: VisitWithVisitPartsWithEmployeeEmail,
    newVisit: VisitWithVisitPartsWithEmployeeEmail
  ) {
    const { subject, emailBody } = visitDataChangedForEmployee(
      {
        ...oldVisit,
        visitParts: oldVisit.visitParts.filter(
          (visitPart) => visitPart.employee.email === employee.email
        )
      },
      {
        ...newVisit,
        visitParts: newVisit.visitParts.filter(
          (visitPart) => visitPart.employee.email === employee.email
        )
      }
    );

    return await this.sendEmail(
      employee.email,
      subject,
      emailBody,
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
    const { subject, emailBody } = visitStatusChangedForEmployee({
      ...visit,
      visitParts: visit.visitParts.filter(
        (visitPart) => visitPart.employeeId === employee.id
      )
    });

    return await this.sendEmail(
      employee.email,
      subject,
      emailBody,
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
    const { subject, emailBody } =
      canceledReservationForClient(reservationData);

    return await this.sendEmail(
      client.email,
      subject,
      emailBody,
      client.companyId
    );
  }

  public async informClientAboutCanceledVisitPart(
    client: ClientBasicData,
    visitPart: VisitPartWithService
  ) {
    const { subject, emailBody } = canceledVisitPartForClient(visitPart);

    return await this.sendEmail(
      client.email,
      subject,
      emailBody,
      client.companyId
    );
  }

  public async informEmployeeAboutCanceledVisitPart(
    employee: EmployeeBasicData,
    visitPart: VisitPartWithService
  ) {
    const { subject, emailBody } = canceledVisitPartForEmployee(visitPart);

    return await this.sendEmail(
      employee.email,
      subject,
      emailBody,
      employee.companyId
    );
  }
}
