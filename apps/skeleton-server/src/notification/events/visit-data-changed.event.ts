import { Company } from '@prisma/client';

import { VisitWithVisitPartsWithServices } from '@/common/prismaTypes';

export class VisitDataChangedEvent {
  email: string;
  oldVisit: VisitWithVisitPartsWithServices;
  newVisit: VisitWithVisitPartsWithServices;
  companyId: Company['id'];

  constructor(
    email: string,
    oldVisit: VisitWithVisitPartsWithServices,
    newVisit: VisitWithVisitPartsWithServices,
    companyId: Company['id']
  ) {
    this.email = email;
    this.oldVisit = oldVisit;
    this.newVisit = newVisit;
    this.companyId = companyId;
  }
}
