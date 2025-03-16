import { Company } from '@prisma/client';

import { ReservationWithDetailedVisitParts } from '@/common/prismaTypes';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class ReservationCancelledEvent extends NotificationEvent {
  clientEmail: string;
  reservation: ReservationWithDetailedVisitParts;

  constructor(
    email: string,
    reservation: ReservationWithDetailedVisitParts,
    companyId: Company['id']
  ) {
    super(NotificationType.RESERVATION_CANCELLED, companyId);

    this.clientEmail = email;
    this.reservation = reservation;
  }
}
