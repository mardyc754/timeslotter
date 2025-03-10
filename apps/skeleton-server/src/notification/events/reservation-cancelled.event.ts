import { ReservationWithDetailedVisitParts } from '@/common/prismaTypes';

export class ReservationCancelledEvent {
  email: string;
  reservation: ReservationWithDetailedVisitParts;

  constructor(email: string, reservation: ReservationWithDetailedVisitParts) {
    this.email = email;
    this.reservation = reservation;
  }
}
