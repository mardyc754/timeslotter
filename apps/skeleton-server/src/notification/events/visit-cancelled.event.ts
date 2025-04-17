import { Company, Reservation } from '@prisma/client';

import {
  ClientData,
  VisitWithVisitPartsWithServices
} from '@/common/prismaTypes';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class VisitCancelledEvent extends NotificationEvent {
  visit: VisitWithVisitPartsWithServices;
  reservationName: Reservation['name'];

  constructor(
    clientData: ClientData,
    visit: VisitWithVisitPartsWithServices,
    reservationName: Reservation['name'],
    companyData: Company
  ) {
    super(NotificationType.VISIT_CANCELLED, companyData, clientData);
    this.visit = visit;
    this.reservationName = reservationName;
  }
}
