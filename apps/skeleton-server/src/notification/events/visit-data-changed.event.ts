import { Company } from '@prisma/client';

import { VisitWithVisitPartsWithServices } from '@/common/prismaTypes';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class VisitDataChangedEvent extends NotificationEvent {
  clientEmail: string;
  oldVisit: VisitWithVisitPartsWithServices;
  newVisit: VisitWithVisitPartsWithServices;

  constructor(
    clientEmail: string,
    oldVisit: VisitWithVisitPartsWithServices,
    newVisit: VisitWithVisitPartsWithServices,
    companyId: Company['id']
  ) {
    super(NotificationType.VISIT_DATA_CHANGED, companyId);

    this.clientEmail = clientEmail;
    this.oldVisit = oldVisit;
    this.newVisit = newVisit;
  }
}
