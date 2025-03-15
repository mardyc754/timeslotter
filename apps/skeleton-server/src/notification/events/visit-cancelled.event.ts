import { Company } from '@prisma/client';

import { VisitWithReservationAndVisitParts } from '@/common/prismaTypes';

export class VisitCancelledEvent {
  clientEmail: string;
  visit: VisitWithReservationAndVisitParts;
  companyId: Company['id'];

  constructor(
    clientEmail: string,
    visit: VisitWithReservationAndVisitParts,
    companyId: Company['id']
  ) {
    this.clientEmail = clientEmail;
    this.visit = visit;
    this.companyId = companyId;
  }
}
