import { Company } from '@prisma/client';

import { VisitPartWithService } from '@/common/prismaTypes';

export class VisitPartCancelledEvent {
  clientEmail: string;
  visitPart: VisitPartWithService;
  companyId: Company['id'];

  constructor(
    clientEmail: string,
    visitPart: VisitPartWithService,
    companyId: Company['id']
  ) {
    this.clientEmail = clientEmail;
    this.visitPart = visitPart;
    this.companyId = companyId;
  }
}
