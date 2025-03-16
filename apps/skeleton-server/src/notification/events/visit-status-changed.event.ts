import { Company } from '@prisma/client';

import { VisitWithVisitPartsWithServices } from '@/common/prismaTypes';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class VisitStatusChangedEvent extends NotificationEvent {
  clientEmail: string;
  visit: VisitWithVisitPartsWithServices;

  constructor(
    clientEmail: string,
    visit: VisitWithVisitPartsWithServices,
    companyId: Company['id']
  ) {
    super(NotificationType.VISIT_STATUS_CHANGED, companyId);

    this.clientEmail = clientEmail;
    this.visit = visit;
  }
}
