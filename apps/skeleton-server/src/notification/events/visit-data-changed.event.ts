import { Company, Reservation } from '@prisma/client';

import {
  ClientData,
  VisitWithVisitPartsWithServices
} from '@/common/prismaTypes';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class VisitDataChangedEvent extends NotificationEvent {
  oldVisit: VisitWithVisitPartsWithServices;
  newVisit: VisitWithVisitPartsWithServices;
  reservationName: Reservation['name'];
  clientData: ClientData;

  constructor(
    clientData: ClientData,
    oldVisit: VisitWithVisitPartsWithServices,
    newVisit: VisitWithVisitPartsWithServices,
    reservationName: Reservation['name'],
    companyData: Company
  ) {
    super(NotificationType.VISIT_DATA_CHANGED, companyData, clientData.email);

    this.oldVisit = oldVisit;
    this.newVisit = newVisit;
    this.reservationName = reservationName;
    this.clientData = clientData;
  }
}
