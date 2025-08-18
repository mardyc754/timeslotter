import { Reservation } from '@timeslotter/skeleton-db';
import { Company } from '@timeslotter/validation-schemas/api/company';

import { ClientData, NotificationVisit } from '@/common/prismaTypes';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class VisitDataChangedEvent extends NotificationEvent {
  oldVisit: NotificationVisit;
  newVisit: NotificationVisit;
  reservationName: Reservation['name'];
  clientData: ClientData;

  constructor(
    clientData: ClientData,
    oldVisit: NotificationVisit,
    newVisit: NotificationVisit,
    reservationName: Reservation['name'],
    companyData: Company
  ) {
    super(NotificationType.VISIT_DATA_CHANGED, companyData, clientData);

    this.oldVisit = oldVisit;
    this.newVisit = newVisit;
    this.reservationName = reservationName;
    this.clientData = clientData;
  }
}
