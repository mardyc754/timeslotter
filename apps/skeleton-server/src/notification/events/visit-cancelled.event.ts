import { Client, Company } from '@prisma/client';

import { VisitWithReservationAndVisitParts } from '@/common/prismaTypes';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class VisitCancelledEvent extends NotificationEvent {
  visit: VisitWithReservationAndVisitParts;

  constructor(
    clientEmail: Client['email'],
    visit: VisitWithReservationAndVisitParts,
    companyId: Company['id']
  ) {
    super(NotificationType.VISIT_CANCELLED, companyId, clientEmail);
    this.visit = visit;
  }
}
