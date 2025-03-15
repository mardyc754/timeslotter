import { Company } from '@prisma/client';

import { VisitWithVisitPartsWithServices } from '@/common/prismaTypes';

export class VisitDataChangedEvent {
  clientEmail: string;
  oldVisit: VisitWithVisitPartsWithServices;
  newVisit: VisitWithVisitPartsWithServices;
  companyId: Company['id'];

  constructor(
    clientEmail: string,
    oldVisit: VisitWithVisitPartsWithServices,
    newVisit: VisitWithVisitPartsWithServices,
    companyId: Company['id']
  ) {
    this.clientEmail = clientEmail;
    this.oldVisit = oldVisit;
    this.newVisit = newVisit;
    this.companyId = companyId;
  }
}
