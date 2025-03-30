import { Client, Company, Reservation } from '@prisma/client';

import { VisitPartWithService } from '@/common/prismaTypes';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class VisitPartCancelledEvent extends NotificationEvent {
  visitPart: VisitPartWithService;
  reservationName: Reservation['name'];

  constructor(
    clientEmail: Client['email'],
    visitPart: VisitPartWithService,
    reservationName: Reservation['name'],
    companyData: Company
  ) {
    super(NotificationType.VISIT_PART_CANCELLED, companyData, clientEmail);
    this.visitPart = visitPart;
    this.reservationName = reservationName;
  }
}
