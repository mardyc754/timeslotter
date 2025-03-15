import type { Company } from '@prisma/client';

import { ReservationWithDetailedVisitParts } from '@/common/prismaTypes';

export class ReservationConfirmedEvent {
  clientEmail: string;
  reservation: ReservationWithDetailedVisitParts;
  companyId: Company['id'];

  constructor(
    clientEmail: string,
    reservation: ReservationWithDetailedVisitParts,
    companyId: Company['id']
  ) {
    this.clientEmail = clientEmail;
    this.reservation = reservation;
    this.companyId = companyId;
  }
}
