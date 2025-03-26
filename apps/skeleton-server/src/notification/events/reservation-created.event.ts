import { Client, Company, Employee, Reservation } from '@prisma/client';

import { ClientData, VisitWithDetailedVisitParts } from '@/common/prismaTypes';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class ReservationCreatedEvent extends NotificationEvent {
  reservationName: Reservation['name'];
  visits: VisitWithDetailedVisitParts[];
  employees: Omit<Employee, 'password'>[];
  clientData: ClientData;
  frequency: Reservation['frequency'];
  companyData: Company;

  constructor(
    clientEmail: Client['email'],
    reservationName: Reservation['name'],
    visits: VisitWithDetailedVisitParts[],
    employees: Omit<Employee, 'password'>[],
    companyId: Company['id'],
    clientData: ClientData,
    frequency: Reservation['frequency'],
    companyData: Company
  ) {
    super(NotificationType.RESERVATION_CREATED, companyId, clientEmail);
    this.reservationName = reservationName;
    this.visits = visits;
    this.employees = employees;
    this.clientData = clientData;
    this.frequency = frequency;
    this.companyData = companyData;
  }
}
