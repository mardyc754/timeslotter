import type { Company } from '@prisma/client';

import { ReservationWithDetailedVisitParts } from '@/common/prismaTypes';

export class ReservationConfirmedEvent {
  email: string;
  reservation: ReservationWithDetailedVisitParts;
  companyId: Company['id'];

  constructor(
    email: string,
    reservation: ReservationWithDetailedVisitParts,
    companyId: Company['id']
  ) {
    this.email = email;
    this.reservation = reservation;
    this.companyId = companyId;
  }
}
