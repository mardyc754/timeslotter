import { ClientData, NotificationVisit } from '@/tenancy/prisma/prismaTypes';
import { Reservation } from '@timeslotter/db-reservation-app';
import { Company } from '@timeslotter/validation-schemas/api/company';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class VisitCancelledEvent extends NotificationEvent {
  visit: NotificationVisit;
  reservationName: Reservation['name'];

  constructor(
    clientData: ClientData,
    visit: NotificationVisit,
    reservationName: Reservation['name'],
    companyData: Company
  ) {
    super(NotificationType.VISIT_CANCELLED, companyData, clientData);
    this.visit = visit;
    this.reservationName = reservationName;
  }
}
