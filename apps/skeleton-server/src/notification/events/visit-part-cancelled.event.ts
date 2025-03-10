import { VisitPartWithService } from '@/common/prismaTypes';

export class VisitPartCancelledEvent {
  email: string;
  visitPart: VisitPartWithService;

  constructor(email: string, visitPart: VisitPartWithService) {
    this.email = email;
    this.visitPart = visitPart;
  }
}
