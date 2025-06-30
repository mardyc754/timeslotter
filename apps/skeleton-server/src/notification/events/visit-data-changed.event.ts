import { Reservation } from '@prisma/client';

import { ClientData, NotificationVisit } from '@/common/prismaTypes';

import { Company } from '@/schemas/company';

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
