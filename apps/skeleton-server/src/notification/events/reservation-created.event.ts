import { Client, Company, Employee, Reservation } from '@prisma/client';

import { VisitWithDetailedVisitParts } from '@/common/prismaTypes';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class ReservationCreatedEvent extends NotificationEvent {
  reservationName: Reservation['name'];
  visits: VisitWithDetailedVisitParts[];
  employees: Omit<Employee, 'password'>[];

  constructor(
    clientEmail: Client['email'],
    reservationName: Reservation['name'],
    visits: VisitWithDetailedVisitParts[],
    employees: Omit<Employee, 'password'>[],
    companyId: Company['id']
  ) {
    super(NotificationType.RESERVATION_CREATED, companyId, clientEmail);
    this.reservationName = reservationName;
    this.visits = visits;
    this.employees = employees;
  }
}
