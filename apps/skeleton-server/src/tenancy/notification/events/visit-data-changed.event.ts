import { ClientData, NotificationVisit } from '@/tenancy/prisma/prismaTypes';
import { Reservation } from '@timeslotter/db-reservation-app';
import { Company } from '@timeslotter/validation-schemas/api/company';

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
