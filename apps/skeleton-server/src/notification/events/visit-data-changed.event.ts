import { VisitWithVisitPartsWithServices } from '@/common/prismaTypes';

export class VisitDataChangedEvent {
  email: string;
  oldVisit: VisitWithVisitPartsWithServices;
  newVisit: VisitWithVisitPartsWithServices;

  constructor(
    email: string,
    oldVisit: VisitWithVisitPartsWithServices,
    newVisit: VisitWithVisitPartsWithServices
  ) {
    this.email = email;
    this.oldVisit = oldVisit;
    this.newVisit = newVisit;
  }
}
