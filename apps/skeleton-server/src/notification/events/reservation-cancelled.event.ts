import { Company } from '@prisma/client';

import { ReservationWithDetailedVisitParts } from '@/common/prismaTypes';

export class ReservationCancelledEvent {
  clientEmail: string;
  reservation: ReservationWithDetailedVisitParts;
  companyId: Company['id'];

  constructor(
    email: string,
    reservation: ReservationWithDetailedVisitParts,
    companyId: Company['id']
  ) {
    this.clientEmail = email;
    this.reservation = reservation;
    this.companyId = companyId;
  }
}
