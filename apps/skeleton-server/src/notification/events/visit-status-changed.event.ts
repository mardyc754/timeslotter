import { Client, Company } from '@prisma/client';

import { VisitWithVisitPartsWithServices } from '@/common/prismaTypes';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class VisitStatusChangedEvent extends NotificationEvent {
  visit: VisitWithVisitPartsWithServices;

  constructor(
    clientEmail: Client['email'],
    visit: VisitWithVisitPartsWithServices,
    companyId: Company['id']
  ) {
    super(NotificationType.VISIT_STATUS_CHANGED, companyId, clientEmail);
    this.visit = visit;
  }
}
