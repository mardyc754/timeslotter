import { Client, Company, Reservation } from '@prisma/client';

import { VisitWithVisitPartsWithServices } from '@/common/prismaTypes';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class VisitCancelledEvent extends NotificationEvent {
  visit: VisitWithVisitPartsWithServices;
  reservationName: Reservation['name'];

  constructor(
    clientEmail: Client['email'],
    visit: VisitWithVisitPartsWithServices,
    reservationName: Reservation['name'],
    companyData: Company
  ) {
    super(NotificationType.VISIT_CANCELLED, companyData, clientEmail);
    this.visit = visit;
    this.reservationName = reservationName;
  }
}
