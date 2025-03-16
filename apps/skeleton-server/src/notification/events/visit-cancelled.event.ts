import { Company } from '@prisma/client';

import { VisitWithReservationAndVisitParts } from '@/common/prismaTypes';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class VisitCancelledEvent extends NotificationEvent {
  clientEmail: string;
  visit: VisitWithReservationAndVisitParts;

  constructor(
    clientEmail: string,
    visit: VisitWithReservationAndVisitParts,
    companyId: Company['id']
  ) {
    super(NotificationType.VISIT_CANCELLED, companyId);

    this.clientEmail = clientEmail;
    this.visit = visit;
  }
}
