import { ClientData, NotificationVisit } from '@/tenancy/prisma/prismaTypes';
import { Reservation } from '@timeslotter/db-reservation-app';
import { Company } from '@timeslotter/validation-schemas/api/company';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class VisitStatusChangedEvent extends NotificationEvent {
  visit: NotificationVisit;
  reservationName: Reservation['name'];
  clientData: ClientData;
  newStatus: string;

  constructor(
    clientData: ClientData,
    visit: NotificationVisit,
    companyData: Company,
    reservationName: Reservation['name'],
    newStatus: string
  ) {
    super(NotificationType.VISIT_STATUS_CHANGED, companyData, clientData);
    this.visit = visit;
    this.reservationName = reservationName;
    this.clientData = clientData;
    this.newStatus = newStatus;
  }
}
