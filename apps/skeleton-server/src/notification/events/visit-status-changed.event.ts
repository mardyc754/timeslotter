import { Company, Reservation } from '@prisma/client';

import {
  ClientData,
  VisitWithVisitPartsWithServices
} from '@/common/prismaTypes';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class VisitStatusChangedEvent extends NotificationEvent {
  visit: VisitWithVisitPartsWithServices;
  reservationName: Reservation['name'];
  clientData: ClientData;
  newStatus: string;

  constructor(
    clientData: ClientData,
    visit: VisitWithVisitPartsWithServices,
    companyData: Company,
    reservationName: Reservation['name'],
    newStatus: string
  ) {
    super(NotificationType.VISIT_STATUS_CHANGED, companyData, clientData.email);
    this.visit = visit;
    this.reservationName = reservationName;
    this.clientData = clientData;
    this.newStatus = newStatus;
  }
}
