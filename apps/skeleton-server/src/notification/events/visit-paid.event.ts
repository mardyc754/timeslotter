import { Reservation } from '@timeslotter/skeleton-db';
import { Company } from '@timeslotter/validation-schemas/api/company';

import { ClientData, NotificationVisit } from '@/common/prismaTypes';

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
