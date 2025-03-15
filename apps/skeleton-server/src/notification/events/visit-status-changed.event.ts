import { Company } from '@prisma/client';

import { VisitWithVisitPartsWithServices } from '@/common/prismaTypes';

export class VisitStatusChangedEvent {
  clientEmail: string;
  visit: VisitWithVisitPartsWithServices;
  companyId: Company['id'];

  constructor(
    clientEmail: string,
    visit: VisitWithVisitPartsWithServices,
    companyId: Company['id']
  ) {
    this.clientEmail = clientEmail;
    this.visit = visit;
    this.companyId = companyId;
  }
}
