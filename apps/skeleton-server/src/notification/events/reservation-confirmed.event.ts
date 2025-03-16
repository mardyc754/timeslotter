import type { Company } from '@prisma/client';

import { ReservationWithDetailedVisitParts } from '@/common/prismaTypes';

import { NotificationType } from '../common/constants';
import { NotificationEvent } from './notification.event';

export class ReservationConfirmedEvent extends NotificationEvent {
  clientEmail: string;
  reservation: ReservationWithDetailedVisitParts;

  constructor(
    clientEmail: string,
    reservation: ReservationWithDetailedVisitParts,
    companyId: Company['id']
  ) {
    super(NotificationType.RESERVATION_CONFIRMED, companyId);

    this.clientEmail = clientEmail;
    this.reservation = reservation;
  }
}
