import { ClientData, VisitPartWithService } from '@/tenancy/prisma/prismaTypes';
import { Reservation } from '@timeslotter/db-reservation-app';
import { Company } from '@timeslotter/validation-schemas/api/company';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class VisitPartCancelledEvent extends NotificationEvent {
  visitPart: VisitPartWithService;
  reservationName: Reservation['name'];

  constructor(
    clientData: ClientData,
    visitPart: VisitPartWithService,
    reservationName: Reservation['name'],
    companyData: Company
  ) {
    super(NotificationType.VISIT_PART_CANCELLED, companyData, clientData);
    this.visitPart = visitPart;
    this.reservationName = reservationName;
  }
}
