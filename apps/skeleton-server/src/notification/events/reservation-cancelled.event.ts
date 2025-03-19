import { Client, Company } from '@prisma/client';

import { ReservationWithDetailedVisitParts } from '@/common/prismaTypes';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class ReservationCancelledEvent extends NotificationEvent {
  reservation: ReservationWithDetailedVisitParts;

  constructor(
    email: Client['email'],
    reservation: ReservationWithDetailedVisitParts,
    companyId: Company['id']
  ) {
    super(NotificationType.RESERVATION_CANCELLED, companyId, email);
    this.reservation = reservation;
  }
}
