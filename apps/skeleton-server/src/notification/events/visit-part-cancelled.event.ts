import { Company } from '@prisma/client';

import { VisitPartWithService } from '@/common/prismaTypes';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class VisitPartCancelledEvent extends NotificationEvent {
  clientEmail: string;
  visitPart: VisitPartWithService;

  constructor(
    clientEmail: string,
    visitPart: VisitPartWithService,
    companyId: Company['id']
  ) {
    super(NotificationType.VISIT_PART_CANCELLED, companyId);

    this.clientEmail = clientEmail;
    this.visitPart = visitPart;
  }
}
