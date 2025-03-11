import { Employee, Reservation } from '@prisma/client';

import { VisitWithDetailedVisitParts } from '@/common/prismaTypes';

export class ReservationCreatedEvent {
  clientEmail: string;
  reservationName: Reservation['name'];
  visits: VisitWithDetailedVisitParts[];
  employees: Omit<Employee, 'password'>[];

  constructor(
    clientEmail: string,
    reservationName: Reservation['name'],
    visits: VisitWithDetailedVisitParts[],
    employees: Omit<Employee, 'password'>[]
  ) {
    this.clientEmail = clientEmail;
    this.reservationName = reservationName;
    this.visits = visits;
    this.employees = employees;
  }
}
