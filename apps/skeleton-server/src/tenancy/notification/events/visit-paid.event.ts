import { ClientData, NotificationVisit } from '@/tenancy/prisma/prismaTypes';
import { Reservation } from '@timeslotter/db-reservation-app';
import { Company } from '@timeslotter/validation-schemas/api/company';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class VisitPaidEvent extends NotificationEvent {
  visit: NotificationVisit;
  reservationName: Reservation['name'];
  clientData: ClientData;

  constructor(
    clientData: ClientData,
    visit: NotificationVisit,
    companyData: Company,
    reservationName: Reservation['name']
  ) {
    super(NotificationType.VISIT_STATUS_CHANGED, companyData, clientData);
    this.visit = visit;
    this.reservationName = reservationName;
    this.clientData = clientData;
  }
}
