import { Company, Employee, Reservation } from '@prisma/client';

import { VisitWithDetailedVisitParts } from '@/common/prismaTypes';

export class ReservationCreatedEvent {
  clientEmail: string;
  reservationName: Reservation['name'];
  visits: VisitWithDetailedVisitParts[];
  employees: Omit<Employee, 'password'>[];
  companyId: Company['id'];

  constructor(
    clientEmail: string,
    reservationName: Reservation['name'],
    visits: VisitWithDetailedVisitParts[],
    employees: Omit<Employee, 'password'>[],
    companyId: Company['id']
  ) {
    this.clientEmail = clientEmail;
    this.reservationName = reservationName;
    this.visits = visits;
    this.employees = employees;
    this.companyId = companyId;
  }
}
