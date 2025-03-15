import { Company } from '@prisma/client';

import { VisitWithVisitPartsWithServices } from '@/common/prismaTypes';

export class VisitStatusChangedEvent {
  email: string;
  visit: VisitWithVisitPartsWithServices;
  companyId: Company['id'];

  constructor(
    email: string,
    visit: VisitWithVisitPartsWithServices,
    companyId: Company['id']
  ) {
    this.email = email;
    this.visit = visit;
    this.companyId = companyId;
  }
}
