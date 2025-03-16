import { Client, Company } from '@prisma/client';

import { VisitPartWithService } from '@/common/prismaTypes';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class VisitPartCancelledEvent extends NotificationEvent {
  visitPart: VisitPartWithService;

  constructor(
    clientEmail: Client['email'],
    visitPart: VisitPartWithService,
    companyId: Company['id']
  ) {
    super(NotificationType.VISIT_PART_CANCELLED, companyId, clientEmail);
    this.visitPart = visitPart;
  }
}
