import type { Client, Company } from '@prisma/client';

import { ReservationWithDetailedVisitParts } from '@/common/prismaTypes';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class ReservationConfirmedEvent extends NotificationEvent {
  reservation: ReservationWithDetailedVisitParts;

  constructor(
    clientEmail: Client['email'],
    reservation: ReservationWithDetailedVisitParts,
    companyId: Company['id']
  ) {
    super(NotificationType.RESERVATION_CONFIRMED, companyId, clientEmail);
    this.reservation = reservation;
  }
}
