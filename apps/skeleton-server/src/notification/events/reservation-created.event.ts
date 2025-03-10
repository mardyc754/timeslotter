import { Reservation } from '@prisma/client';

import { VisitWithDetailedVisitParts } from '@/common/prismaTypes';

export class ReservationCreatedEvent {
  email: string;
  reservationName: Reservation['name'];
  visits: VisitWithDetailedVisitParts[];

  constructor(
    email: string,
    reservationName: Reservation['name'],
    visits: VisitWithDetailedVisitParts[]
  ) {
    this.email = email;
    this.reservationName = reservationName;
    this.visits = visits;
  }
}
