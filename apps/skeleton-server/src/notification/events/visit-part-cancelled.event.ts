import { Company } from '@prisma/client';

import { VisitPartWithService } from '@/common/prismaTypes';

export class VisitPartCancelledEvent {
  email: string;
  visitPart: VisitPartWithService;
  companyId: Company['id'];

  constructor(
    email: string,
    visitPart: VisitPartWithService,
    companyId: Company['id']
  ) {
    this.email = email;
    this.visitPart = visitPart;
    this.companyId = companyId;
  }
}
