import { VisitWithVisitPartsWithServices } from '@/common/prismaTypes';

export class VisitStatusChangedEvent {
  email: string;
  visit: VisitWithVisitPartsWithServices;

  constructor(email: string, visit: VisitWithVisitPartsWithServices) {
    this.email = email;
    this.visit = visit;
  }
}
