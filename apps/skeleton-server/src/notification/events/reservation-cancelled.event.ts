import { Client, Company } from '@prisma/client';

import { ReservationWithDetailedVisitParts } from '@/common/prismaTypes';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class ReservationCancelledEvent extends NotificationEvent {
  reservation: ReservationWithDetailedVisitParts;

  constructor(
    email: Client['email'],
    reservation: ReservationWithDetailedVisitParts,
    companyData: Company
  ) {
    super(NotificationType.RESERVATION_CANCELLED, companyData, email);
    this.reservation = reservation;
  }
}
